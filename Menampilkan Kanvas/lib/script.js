let gl,
    shaderProgram;
let numVertices = 1;

window.addEventListener("DOMContentLoaded", ()=> {
    const ok = initGL()
    if(!ok) return 
    createShaders()

    initBuffers()
    draw()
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
    gl.clearColor(1, 1, 1, 1)
    
    return true
}

function createShaders() {
    let vs = "";
    vs += "attribute vec4 a_position;";
    vs += "attribute float a_pointSize;"; // Ganti pointSize menjadi a_pointSize untuk konsistensi
    vs += "void main(void) {";
    vs += "  gl_Position = a_position;"; // PERBAIKAN: Gunakan a_position
    vs += "  gl_PointSize = a_pointSize;"; // PERBAIKAN: Gunakan a_pointSize
    vs += "}";

    let vertexShader = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertexShader, vs);
    gl.compileShader(vertexShader);
    // Tambahkan pengecekan error shader compile
    if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)) {
        console.error("Vertex Shader Error:", gl.getShaderInfoLog(vertexShader));
    }

    let fs = "";
    fs += "precision mediump float;"; 
    fs += "void main() {";
    // PERBAIKAN: Hapus fs.trim() dan tambahkan kurung kurawal penutup
    fs += "  gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);"; 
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

function initBuffers() {
    let vertices = new Float32Array([
        0.0, 0.0 
    ]);

    // Data Ukuran Titik (hanya 1 nilai):
    let sizes = new Float32Array([
        100.0 
    ]);

    // 1. Buffer Posisi
    let positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    let a_position = gl.getAttribLocation(shaderProgram, 'a_position');
    gl.vertexAttribPointer(a_position, 2, gl.FLOAT, false, 0, 0); // 2 komponen (x, y)
    gl.enableVertexAttribArray(a_position);

    // 2. Buffer Ukuran
    let sizeBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, sizes, gl.STATIC_DRAW);
    
    let a_pointSize = gl.getAttribLocation(shaderProgram, 'a_pointSize');
    gl.vertexAttribPointer(a_pointSize, 1, gl.FLOAT, false, 0, 0); // 1 komponen (size)
    gl.enableVertexAttribArray(a_pointSize);
}

function draw() {
    gl.clear(gl.COLOR_BUFFER_BIT)
    // Gunakan numVertices yang sudah kita definisikan (yaitu 1)
    gl.drawArrays(gl.POINTS, 0, numVertices) 
}