const inputMatrixC = document.querySelectorAll(".result-matrix input");
const inputMatrixA = document.querySelectorAll(".first-matrix input");
const inputMatrixB = document.querySelectorAll(".second-matrix input");


const getElements = () => {
    const valueMatrixA = [...inputMatrixA].map(n => parseFloat(n.value) || 0);
    const valueMatrixB = [...inputMatrixB].map(n => parseFloat(n.value) || 0);
    const symbol = document.getElementById("operator-container");
    const symbolValue = symbol.value;
    const matrixA = [];
    const matrixB = [];
    const matrixC = [];
    
    for (let i=0; i<9; i+=3) {
        const rowMatrixA = valueMatrixA.slice(i, i + 3);
        const rowMatrixB = valueMatrixB.slice(i, i + 3);
        matrixA.push(rowMatrixA);
        matrixB.push(rowMatrixB);
    }

    if (symbolValue === "+" || symbolValue === "-") {
        sum(matrixA, matrixB, matrixC, symbolValue)
    } else if (symbolValue === "x") {
        multiplication(matrixA, matrixB, matrixC)
    }
}

const sum = (A, B, C, S) => {

    let sum = 0;

    if (S === "+") {
        for (j=0; j<3; j++) {
            for (k=0; k<3; k++) {
                sum += (A[j][k]+B[j][k]);
                C.push(sum);
                sum = 0;
            }
        }
    } else {
        for (j=0; j<3; j++) {
            for (k=0; k<3; k++) {
                sum += (A[j][k]-B[j][k]);
                C.push(sum);
                sum = 0;
            }
        }
    }
    resultMatrixC(C);
}


const multiplication = (A, B, C) => {

    let product = 0;

    for (let j=0; j<3; j++) {
        for (let m=0; m<3; m++) {
            for (let k=0; k<3; k++) {
                product += A[j][k]*B[k][m];
            }
            C.push(product);
            product = 0
            continue
        }
    }
   resultMatrixC(C);
}

const resultMatrixC = (result) => {
    inputMatrixC.forEach((inputElement, index) => {
        inputElement.value = result[index];
    })
}

const cleanerMatrixA = () => {
    inputMatrixA.forEach((inputElement) => {
        inputElement.value = null;
    })
}

const cleanerMatrixB = () => {
    inputMatrixB.forEach((inputElement) => {
        inputElement.value = null;
    })
}

const cleanMatrixA = document.getElementById("matrix-A-cleaner");
cleanMatrixA.addEventListener("click", cleanerMatrixA);
const cleanMatrixB = document.getElementById("matrix-B-cleaner");
cleanMatrixB.addEventListener("click", cleanerMatrixB);
const calculator_btn = document.getElementById("calculate-btn");
calculator_btn.addEventListener("click", getElements);
