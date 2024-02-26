window.onload = (event => {
    document.getElementById('submit').addEventListener('click', submit);

    function submit() {
        let indicator = document.getElementById('indicator');
        let input1 = parseInt(document.getElementById('inp1').value);
        let percent = (1 / input1) * 100;
        console.log(percent);
        indicator.style.left = `calc(${percent}% + 4.5px)`


    }
})