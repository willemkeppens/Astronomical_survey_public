window.onload = (event => {
    document.getElementById('submit').addEventListener('click', submit);

    function submit() {
        let box1 = document.getElementById('box1');
        let box2 = document.getElementById('box2');
        let box3 = document.getElementById('box3');
        let input1 = parseInt(document.getElementById('inp1').value);
        let input2 = parseInt(document.getElementById('inp2').value);
        const startValue = 1;
        const startValueString = startValue + "em";
        if (input1 == input2) {
            setSize(box1, startValueString);
            setSize(box2, startValueString);
        } else if (input1 > input2) {
            // INPUT 1 IS GROTER
            setSize(box1, input1 / input2 * startValue + "em")
            setSize(box2, startValue + "em")
        } else {
            // INPUT 2 IS GROTER
            setSize(box1, startValue + "em")
            setSize(box2, input2 / input1 * startValue + "em")
        }

    }


    function setSize(box, size) {
        box.style.height = size;
        box.style.width = size
    }
})