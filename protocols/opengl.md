---
id: "opengl"
name: "OpenGL"
version: "OpenGL 4.6"
domain: "systems"
status: "stable"
intents:
  - "graphics"
  - "3d-rendering"
official_spec_url: "https://registry.khronos.org/OpenGL/index_gl.php"
schema_url: "https://registry.khronos.org/OpenGL/index_gl.php"
validator_cli: "glslangValidator shader.vert"
must_rules:
  - "MUST check the shader compile status with glGetShaderiv(GL_COMPILE_STATUS) and read the info log on failure."
  - "MUST check the program link status with glGetProgramiv(GL_LINK_STATUS) before using the program."
  - "MUST declare the GLSL version with a #version directive as the first line of every shader."
  - "MUST delete shader and program objects with glDeleteShader and glDeleteProgram when they are no longer needed."
must_not_rules:
  - "MUST NOT call OpenGL functions outside a current context; every call requires a context bound to the calling thread."
  - "MUST NOT use removed fixed-function calls such as glBegin/glEnd in a core profile context."
  - "MUST NOT ignore shader compiler errors and render with a failed program."
  - "MUST NOT assume a default framebuffer size; query the drawing buffer size after every resize."
---

# OpenGL 4.6

The cross-platform API for rendering 2D and 3D graphics. Use it when an application needs direct, portable access to GPU rendering on desktop platforms.

```ts
// Canonical WebGL2 flow, which follows the same shader compile, link, and
// use-program discipline as desktop OpenGL 4.6 core profile.
export function createProgram(gl: WebGL2RenderingContext, vertexSource: string, fragmentSource: string): WebGLProgram {
  const compile = (type: number, source: string): WebGLShader => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) ?? "Shader compile failed");
    }
    return shader;
  };

  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? "Program link failed");
  }
  gl.useProgram(program);
  return program;
}

export const example = createProgram;
```

## Sources / Citations

- Official spec: https://registry.khronos.org/OpenGL/index_gl.php
- Maintainer / standards body: Khronos Group
- Version: OpenGL 4.6
