const form = document.getElementById('triangle-form');
const resultElement = document.getElementById('result');

 function CalculateTriangle() {
   
    const Base = parseFloat(form.elements['b'].value);    
    const height = parseFloat(form.elements['h'].value);

    if (!Base || !height) {
        alert('pls, fill up the input field');
    } else {
        const areaOfATriangle = height * Base / 2;
        resultElement.innerHTML = 'The area of a triangle is' + ' ' + areaOfATriangle.toFixed(2);
    }

 };
