let gl,
    shaderProgram;
let numVertices = 1; // Tetap 1 karena kita hanya menggambar satu titik

window.addEventListener("DOMContentLoaded", ()=> {
    const ok = initGL()
    if(!ok) return 
    createShaders() // 1. Setup dan Kompilasi Shader
    createVertices() // 2. Passing data (Posisi, Ukuran, Warna)
    draw() // 3. Proses Gambar
})

function initGL() {
    let canvas = document.getElementById("canvas")
    if (!canvas) {
        console.error("Canvas element with ID 'canvas' not found.")
        return false
    }
    gl = canvas.getContext("webgl")
    if (!gl) {
        console.error("Failed to get the rendering context for WebGL.")
        return false
    }
    
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clearColor(1, 1, 1, 1) // Latar belakang putih
    
    return true
}

function createShaders() {
    let vs = "";
    vs += "attribute vec4 a_position;";
    vs += "attribute float a_pointSize;";
    vs += "void main(void) {";
    vs += "  gl_Position = a_position;"; // Mengambil posisi dari Attribute
    vs += "  gl_PointSize = a_pointSize;"; // Mengambil ukuran dari Attribute
    vs += "}";

    let vertexShader = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertexShader, vs);
    gl.compileShader(vertexShader);
    if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)) {
        console.error("Vertex Shader Error:", gl.getShaderInfoLog(vertexShader));
    }

    let fs = "";
    fs += "precision mediump float;"; 
    fs += "uniform vec4 u_color;"; // DEKLARASI UNIFORM untuk warna
    fs += "void main() {";
    fs += "  gl_FragColor = u_color;"; // Menggunakan data Uniform untuk warna
    fs += "}"; 

    let fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fragmentShader, fs);
    gl.compileShader(fragmentShader);

    if (!gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS)) {
        console.error("Fragment Shader Error:", gl.getShaderInfoLog(fragmentShader));
    }

    shaderProgram = gl.createProgram(); 
    gl.attachShader(shaderProgram, vertexShader);
    gl.attachShader(shaderProgram, fragmentShader);
    gl.linkProgram(shaderProgram);
    
    if (!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS)) {
        console.error("Shader Program Error:", gl.getProgramInfoLog(shaderProgram));
    }

    gl.useProgram(shaderProgram);
}

// FUNGSI BARU: Menggunakan non-buffered attribute dan uniform, sesuai pola gambar
function createVertices() {
    // 1. Posisi Titik (Attribute Non-Buffered)
    // Tengah Kanvas WebGL = (0.0, 0.0)
    var a_position = gl.getAttribLocation(shaderProgram, "a_position");
    // gl.vertexAttrib4f: Mengatur nilai Attribute global
    gl.vertexAttrib4f(a_position, 0.0, 0.0, 0.0, 1.0); 

    // 2. Ukuran Titik (Attribute Non-Buffered)
    var a_pointSize = gl.getAttribLocation(shaderProgram, "a_pointSize");
    gl.vertexAttrib1f(a_pointSize, 100.0);

    // 3. Warna Titik (Uniform)
    // Merah: (R, G, B, A) = (1.0, 0.0, 0.0, 1.0)
    var u_color = gl.getUniformLocation(shaderProgram, "u_color");
    // gl.uniform4f: Mengatur nilai Uniform global
    gl.uniform4f(u_color, 1, 0, 1, 1);
}

function draw() {
    gl.clear(gl.COLOR_BUFFER_BIT) // Bersihkan kanvas
    gl.drawArrays(gl.POINTS, 0, numVertices) // Gambar 1 titik
}