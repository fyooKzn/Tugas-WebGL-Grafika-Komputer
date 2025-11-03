var gl,
    shaderProgram,
    vertices = []; // Deklarasi vertices global

initGL();
createShaders();
createVertices();
draw();

// --- INIT GL FUNCTION (Lini 9-16) ---
function initGL() {
    var canvas = document.getElementById("canvas");
    // console.log(canvas); // Dihapus untuk membersihkan konsol
    gl = canvas.getContext("webgl");
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(1, 1, 1, 1);
}

// --- CREATE SHADERS FUNCTION (Lini 18-47) ---
function createShaders() {
    // 1. Vertex Shader Source
    var vs = "";
    vs += "attribute vec4 coords;";      // Posisi
    vs += "attribute float pointSize;";  // Ukuran (Walaupun akan diset uniform, sebaiknya tetap dideklarasikan)
    vs += "void main(void) {";
    vs += "  gl_Position = coords;";
    vs += "  gl_PointSize = pointSize;";
    vs += "}";

    // 2. Fragment Shader Source
    var fs = "";
    fs += "precision mediump float;";
    fs += "uniform vec4 color;";       // Warna (akan diset uniform)
    fs += "void main(void) {";
    fs += "  gl_FragColor = color;";
    fs += "}";

    // 3. Kompilasi dan Link
    var vertexShader = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertexShader, vs);
    gl.compileShader(vertexShader);
    // Tambahkan pengecekan error shader compile
    if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)) {
        console.error("Vertex Shader Error:", gl.getShaderInfoLog(vertexShader));
    }

    var fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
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

// --- CREATE VERTICES FUNCTION (Lini 49-71) ---
function createVertices() {
    // Data 3 Titik (3x3 = 9 nilai)
    vertices = [
        -0.9, -0.9, 0.0,  // Titik 1: Kiri Bawah
        0.9, -0.9, 0.0,   // Titik 2: Tengah Bawah
        0.0, 0.9, 0.0     // Titik 3: Tengah Atas
    ];
    
    // 1. BUFFERS UNTUK POSISI (coords)
    var buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

    // Dapatkan lokasi 'coords' dan kaitkan dengan buffer
    var coords = gl.getAttribLocation(shaderProgram, "coords");
    gl.vertexAttribPointer(coords, 3, gl.FLOAT, false, 0, 0); // 3 komponen (x, y, z)
    gl.enableVertexAttribArray(coords);
    
    // Melepaskan buffer (Best Practice)
    gl.bindBuffer(gl.ARRAY_BUFFER, null); 
    
    // 2. ATRIBUT NON-BUFFERED (Karena data ukuran tidak di-buffer)
    // Perhatikan: Dalam aplikasi nyata, ukuran dan warna seringkali juga dibuffer.
    // Tapi mengikuti pola kode yang ada:
    
    // Ukuran Titik (pointSize)
    var pointSize = gl.getAttribLocation(shaderProgram, "pointSize");
    gl.vertexAttrib1f(pointSize, 20); // Nilai 20 diambil dari Lini 68

    // Warna Titik (color - Uniform)
    var color = gl.getUniformLocation(shaderProgram, "color");
    gl.uniform4f(color, 1, 0, 0, 1); // Warna Merah (R=1, G=0, B=0, A=1)
}

// --- DRAW FUNCTION (Lini 73-76) ---
function draw() {
    gl.clear(gl.COLOR_BUFFER_BIT);
    // PERBAIKAN: Gunakan 3 karena ada 3 titik
    gl.drawArrays(gl.POINTS, 0, 3); 
}