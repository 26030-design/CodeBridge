const workspace = Blockly.inject("blocklyDiv", {
  toolbox: toolbox
});

console.log(Blockly.VERSION);
console.log(Blockly.Python);
console.log(typeof Blockly.Python);

function updatePythonCode() {

    const code = Blockly.Python.workspaceToCode(workspace);

    document.getElementById("pythonCode").textContent = code;

    explainCode(code);
} {
  const code = Blockly.Python.workspaceToCode(workspace);
  document.getElementById("pythonCode").textContent = code;
}

workspace.addChangeListener(updatePythonCode);
function explainCode(code) {

    let explanation = "";

    if (code.includes("for")) {
        explanation += "🔹 for : 반복문입니다.<br>";
    }

    if (code.includes("range")) {
        explanation += "🔹 range() : 반복 횟수를 정합니다.<br>";
    }

    if (code.includes("print")) {
        explanation += "🔹 print() : 화면에 글자를 출력합니다.<br>";
    }

    if (code.includes("=")) {
        explanation += "🔹 = : 변수에 값을 저장합니다.<br>";
    }

    document.getElementById("explanation").innerHTML = explanation;
}
let pyodide;

async function initPyodide() {
    pyodide = await loadPyodide();
}

initPyodide();
document.getElementById("runButton").addEventListener("click", runPython);

async function runPython() {

    const code =
        document.getElementById("pythonCode").textContent;

    try{

        const result =
            await pyodide.runPythonAsync(code);

        document.getElementById("output").textContent =
            result ?? "실행 완료";

    }catch(err){

        document.getElementById("output").textContent =
            err;

    }

}