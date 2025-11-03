var gl,
    shaderProgram,
    vertices; // Deklarasi global untuk vertices

// Panggilan fungsi utama
initGL();
createShaders();
createVertices();
draw();

// --- 1. INIT GL FUNCTION ---
function initGL() {
    var canvas = document.getElementById("canvas");
    // console.log(canvas); // Dihapus/Dikomendasikan
    
    if (!canvas) {
        console.error("Canvas element not found.");
        return;
    }

    gl = canvas.getContext("webgl");
    
    if (!gl) {
        console.error("Failed to get WebGL context.");
        return;
    }

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(1, 1, 1, 1); // Latar belakang putih
}

// --- 2. CREATE SHADERS FUNCTION ---
function createShaders() {
    // Memuat shader dari elemen <script> HTML menggunakan fungsi getShader
    var vertexShader = getShader(gl, "shader-vs");
    var fragmentShader = getShader(gl, "shader-fs");
    
    if (!vertexShader || !fragmentShader) return; // Berhenti jika gagal load/compile

    shaderProgram = gl.createProgram();
    gl.attachShader(shaderProgram, vertexShader);
    gl.attachShader(shaderProgram, fragmentShader);
    gl.linkProgram(shaderProgram);
    
    if (!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS)) {
        console.error("Error linking shader program:", gl.getProgramInfoLog(shaderProgram));
    }

    gl.useProgram(shaderProgram);
}

// --- 3. CREATE VERTICES FUNCTION ---
function createVertices() {
    // Data 3 Titik (3x3 = 9 nilai float)
    vertices = [
        -0.9, -0.9, 0.0,  // Titik 1
        0.9, -0.9, 0.0,   // Titik 2
        0.0, 0.9, 0.0     // Titik 3
    ];
    
    // 1. BUFFERS UNTUK POSISI (coords)
    var buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

    // Dapatkan lokasi 'coords' dan kaitkan dengan buffer
    var coords = gl.getAttribLocation(shaderProgram, "coords");
    gl.vertexAttribPointer(coords, 3, gl.FLOAT, false, 0, 0); // 3 komponen (x, y, z)
    gl.enableVertexAttribArray(coords);
    
    // Melepaskan buffer
    gl.bindBuffer(gl.ARRAY_BUFFER, null); 
    
    // 2. ATRIBUT NON-BUFFERED (PointSize)
    var pointSize = gl.getAttribLocation(shaderProgram, "pointSize");
    gl.vertexAttrib1f(pointSize, 20); 

    // 3. WARNA UNIFORM (Hitam)
    var color = gl.getUniformLocation(shaderProgram, "color");
    gl.uniform4f(color, 0, 0, 0, 1); 
}

// --- 4. DRAW FUNCTION ---
function draw() {
    gl.clear(gl.COLOR_BUFFER_BIT);
    // Menggambar 3 titik sebagai segitiga
    gl.drawArrays(gl.TRIANGLES, 0, 3); 
}


/* --- 5. FUNGSI GET SHADER (Diambil dari Pola Kode Anda) --- */

/**
 * Memuat dan mengkompilasi shader dari elemen <script> HTML.
 * Sumber: https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Adding_2D_content_to_a_WebGL_context
 */
function getShader(gl, id) {
    var shaderScript = document.getElementById(id);

    if (!shaderScript) {
        alert("Could not find shader script with ID: " + id);
        return null;
    }

    var theSource = "";
    var currentChild = shaderScript.firstChild;
    
    while (currentChild) {
        if (currentChild.nodeType == currentChild.TEXT_NODE) {
            theSource += currentChild.textContent;
        }
        currentChild = currentChild.nextSibling;
    }

    var shader;
    if (shaderScript.type == "x-shader/x-fragment") {
        shader = gl.createShader(gl.FRAGMENT_SHADER);
    } else if (shaderScript.type == "x-shader/x-vertex") {
        shader = gl.createShader(gl.VERTEX_SHADER);
    } else {
        // Unknown shader type
        return null;
    }

    gl.shaderSource(shader, theSource);
    gl.compileShader(shader);

    // See if it compiled successfully
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        alert("An error occurred compiling the shaders: " + gl.getShaderInfoLog(shader));
        return null;
    }

    return shader;
}