// --- Functions for Chapter 43-48 ---

// Q1 Function
function q1ShowMessage() {
    document.getElementById('q1_message_output').innerText = 'You clicked the link! (Simulated alert)';
}

// Q2 Function
function q2ShowMessage(phoneName) {
    document.getElementById('q2_message_output').innerText = 'Thanks for purchasing a ' + phoneName + ' from us!';
}

// Q3 Function
function deleteRow(rowIndex) {
    var rowId = 'row_' + rowIndex;
    var row = document.getElementById(rowId);
    if (row) {
        row.parentNode.removeChild(row);
    }
}

// Q4 Functions
function changeImage() {
    document.getElementById('q4_image').src = img2Src;
}

function resetImage() {
    document.getElementById('q4_image').src = img1Src;
}

// Q5 Functions
function increaseCounter() {
    counterValue++;
    document.getElementById('counter_display').innerText = counterValue;
}

function decreaseCounter() {
    counterValue--;
    document.getElementById('counter_display').innerText = counterValue;
}