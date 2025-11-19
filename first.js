 // --- Elements & State ---
    const boxes = document.querySelectorAll('.box');
    const reset = document.querySelector('.reset');
    const newGameBtn = document.querySelector('#new-btn');
    const msgContainer = document.querySelector('.msgContainer');
    const msg = document.querySelector('#msg');
    const turnIndicator = document.querySelector('#turnIndicator');

    let turnO = true; // true -> O's turn; false -> X's turn

    // Winning patterns (0..8 index)
    const winPatterns = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];

    // initialize
    function init() {
      turnO = true;
      turnIndicator.innerText = 'O';
      msgContainer.classList.add('hidden');

      boxes.forEach((box) => {
        box.innerText = '';
        box.disabled = false;
        box.classList.remove('text-indigo-600','text-rose-600');
      });
    }

    // show winner
    function showWinner(winner) {
      msg.innerHTML = `🎉 Congratulations! Winner is <strong>${winner}</strong>`;
      msgContainer.classList.remove('hidden');
      // highlight winning color where possible
      boxes.forEach(b => b.disabled = true);
    }

    // show draw
    function showDraw() {
      msg.innerHTML = '😐 It\'s a Draw!';
      msgContainer.classList.remove('hidden');
    }

    // check winner or draw
    function checkWinner() {
      let winnerFound = false;

      for (const pattern of winPatterns) {
        const [a,b,c] = pattern;
        const v1 = boxes[a].innerText;
        const v2 = boxes[b].innerText;
        const v3 = boxes[c].innerText;

        if (v1 !== '' && v1 === v2 && v2 === v3) {
          winnerFound = true;
          // highlight winning boxes text color
          boxes[a].classList.add(v1 === 'O' ? 'text-indigo-600' : 'text-rose-600');
          boxes[b].classList.add(v1 === 'O' ? 'text-indigo-600' : 'text-rose-600');
          boxes[c].classList.add(v1 === 'O' ? 'text-indigo-600' : 'text-rose-600');

          showWinner(v1);
          break;
        }
      }

      if (!winnerFound) {
        // check draw
        let allFilled = true;
        boxes.forEach(b => { if (b.innerText === '') allFilled = false; });
        if (allFilled) {
          showDraw();
        }
      }
    }

    // box click handler
    boxes.forEach((box) => {
      box.addEventListener('click', () => {
        if (box.innerText !== '') return; // safety

        if (turnO) {
          box.innerText = 'O';
          // optional color
          box.classList.add('text-indigo-600');
          turnO = false;
          turnIndicator.innerText = 'X';
        } else {
          box.innerText = 'X';
          box.classList.add('text-rose-600');
          turnO = true;
          turnIndicator.innerText = 'O';
        }

        box.disabled = true;
        checkWinner();
      });
    });

    // new game / reset
    newGameBtn.addEventListener('click', init);
    reset.addEventListener('click', init);

    // start
    init();
  