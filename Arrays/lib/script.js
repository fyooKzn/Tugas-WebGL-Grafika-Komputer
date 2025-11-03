var gl,
    shaderProgram,
    vertices; // Deklarasi vertices global

// Panggilan fungsi utama
initGL();
createShaders();
createVertices();
draw();

// --- INIT GL FUNCTION (Lini 10-16) ---
function initGL() {
    var canvas = document.getElementById("canvas");
    // console.log(canvas); // Dihapus
    gl = canvas.getContext("webgl");
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(1, 1, 1, 1);
}

// --- CREATE SHADERS FUNCTION (Lini 18-47) ---
function createShaders() {
    // 1. Vertex Shader Source
    var vs = "";
    vs += "attribute vec4 coords;";
    vs += "attribute float pointSize;";
    vs += "void main(void) {";
    vs += "  gl_Position = coords;";
    vs += "  gl_PointSize = pointSize;";
    vs += "}";

    // 2. Fragment Shader Source
    var fs = "";
    fs += "precision mediump float;";
    fs += "uniform vec4 color;";
    fs += "void main(void) {";
    fs += "  gl_FragColor = color;";
    fs += "}";

    // 3. Kompilasi dan Link
    var vertexShader = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertexShader, vs);
    gl.compileShader(vertexShader);

    var fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fragmentShader, fs);
    gl.compileShader(fragmentShader);

    shaderProgram = gl.createProgram();
    gl.attachShader(shaderProgram, vertexShader);
    gl.attachShader(shaderProgram, fragmentShader);
    gl.linkProgram(shaderProgram);
    gl.useProgram(shaderProgram);
}

// --- CREATE VERTICES FUNCTION (Lini 49-79) ---
function createVertices() {
    // Data 9 Titik (9 x 3 = 27 nilai float)
    vertices = [
        // 3 titik pertama (indeks 0 hingga 2)
        -0.9, 0.5, 0, 
        -0.7, -0.5, 0, 
        -0.5, 0.5, 0, 
        
        // 4 titik di tengah (indeks 3 hingga 6)
        -0.3, -0.5, 0, 
        -0.1, 0.5, 0, 
        0.1, -0.5, 0, 
        0.3, 0.5, 0, 
        
        // 3 titik terakhir (indeks 7 hingga 9)
        0.5, -0.5, 0, 
        0.7, 0.5, 0, 
        0.9, -0.5, 0
    ];
    
    // 1. BUFFERS UNTUK POSISI (coords)
    var buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

    // Dapatkan lokasi 'coords' dan kaitkan dengan buffer
    var coords = gl.getAttribLocation(shaderProgram, "coords");
    
    // gl.vertexAttrib3f(coords, 0.5, 0.5, 0); // Baris ini DIHAPUS karena bertentangan dengan penggunaan buffer
    gl.vertexAttribPointer(coords, 3, gl.FLOAT, false, 0, 0); // 3 komponen (x, y, z)
    gl.enableVertexAttribArray(coords);
    
    // Melepaskan buffer (Best Practice)
    gl.bindBuffer(gl.ARRAY_BUFFER, null); 
    
    // 2. ATRIBUT NON-BUFFERED (PointSize)
    var pointSize = gl.getAttribLocation(shaderProgram, "pointSize");
    gl.vertexAttrib1f(pointSize, 20); // Ukuran titik diset 20

    // 3. WARNA UNIFORM
    var color = gl.getUniformLocation(shaderProgram, "color");
    gl.uniform4f(color, 0, 0, 0, 1); // Warna diset Hitam (0, 0, 0, 1)
}

// --- DRAW FUNCTION (Lini 80-84) ---
function draw() {
    gl.clear(gl.COLOR_BUFFER_BIT);
    
    // Gambar LINE_STRIP pertama: Menggunakan 3 titik, dimulai dari indeks 0
    // (Vertices ke-0, ke-1, ke-2)
    gl.drawArrays(gl.LINE_STRIP, 0, 3);
    
    // Gambar LINE_STRIP kedua: Menggunakan 3 titik, dimulai dari indeks 7
    // (Vertices ke-7, ke-8, ke-9)
    gl.drawArrays(gl.LINE_STRIP, 7, 3);
}