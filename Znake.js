    //Score
    let count = 0;
    let BestScore = 0;

    let blockSize = 25;
    let total_row = 17; //total row number
    let total_col = 17; //total column number
    let board;
    let context;

    let snakeX = blockSize * 5;
    let snakeY = blockSize * 5;

    let isPaused = false;

    // Set the total number of rows and columns
    let speedX = 0;  //speed of snake in x coordinate.
    let speedY = 0;  //speed of snake in Y coordinate.

    let snakeBody = [];

    let foodX;
    let foodY;

    let gameOver = false;

    // Game sounds
    let EatSound = new Audio('eating.m4a');
    EatSound.volume = 0.8;
    let GameOverSound = new Audio('game_over.mp3');
    GameOverSound.volume = 0.1;

    window.onload = function () 
    {
        // Set board height and width
        board = document.getElementById("board");
        board.height = total_row * blockSize;
        board.width = total_col * blockSize;
        context = board.getContext("2d");

        placeFood();
        document.addEventListener("keyup", changeDirection);  //for movements
        // Set snake speed
        setInterval(update, 1000 / 6);
        let SavedData = localStorage.getItem('SavedScore');
        if (SavedData) 
        {
            BestScore = JSON.parse(SavedData);
        }
        document.getElementById("score").innerText = BestScore;
    }

    function update() 
    {
        if (gameOver) 
        {
            return;
        }

        if (isPaused) return;

        // Background of a Game
        context.fillStyle = "rgb(189, 194, 199)";
        context.fillRect(0, 0, board.width, board.height);

        // Set food color and position
        context.fillStyle = "rgb(201, 22, 22)";
        context.fillRect(foodX, foodY, blockSize, blockSize);

        if (snakeX == foodX && snakeY == foodY) 
        {
            snakeBody.push([foodX, foodY]);
            EatSound.play();
            placeFood();
            count++;
        }

        // body of snake will grow
        for (let i = snakeBody.length - 1; i > 0; i--) 
        {
            // it will store previous part of snake to the current part
            snakeBody[i] = snakeBody[i - 1];
        }
        if (snakeBody.length) 
        {
            snakeBody[0] = [snakeX, snakeY];
        }

        context.fillStyle = "rgb(173, 196, 165)";
        snakeX += speedX * blockSize; //updating Snake position in X coordinate.
        snakeY += speedY * blockSize;  //updating Snake position in Y coordinate.
        context.fillRect(snakeX, snakeY, blockSize, blockSize);
        document.getElementById("counter").innerText = count;
        for (let i = 0; i < snakeBody.length; i++) 
        {
            context.fillStyle = "rgb(191, 219, 182)";
            context.fillRect(snakeBody[i][0], snakeBody[i][1], blockSize, blockSize);
        }

        if (snakeX < 0 
            || snakeX > total_col * blockSize 
            || snakeY < 0 
            || snakeY > total_row * blockSize) 
        { 
            if(BestScore < count)
                {
                    BestScore = count;
                    localStorage.setItem('SavedScore', JSON.stringify(BestScore));
                }

            // Out of bound condition
            gameOver = true;
            GameOverSound.play();
            alert("Game Over \n\n Your score: " + BestScore + "\n\nClick OK to restart");
            window.location.reload();
        }

        for (let i = 0; i < snakeBody.length; i++) 
        {
            if (snakeX == snakeBody[i][0] && snakeY == snakeBody[i][1]) 
            { 
                if(BestScore < count)
                {
                    BestScore = count;
                    localStorage.setItem('SavedScore', JSON.stringify(BestScore));
                }

                // Snake eats own body
                gameOver = true;
                GameOverSound.play();
                alert("Game Over \n\n Your score: " + BestScore + "\n\nClick OK to restart");
                window.location.reload();
            }
        }

        const btn = document.getElementById('pauseBtn');
        btn.addEventListener('click', () => 
        {
            isPaused = !isPaused; // Переключает состояние
            btn.textContent = isPaused ? 'Продолжить' : 'Пауза';
        });
    }

    // Movement of the Snake - We are using addEventListener
    function changeDirection(e) 
    {
        if (e.code == "ArrowUp" && speedY != 1) 
        { 
            // If up arrow key pressed with this condition...
            // snake will not move in the opposite direction
            speedX = 0;
            speedY = -1;
        }
        else if (e.code == "ArrowDown" && speedY != -1) 
        {
            //If down arrow key pressed
            speedX = 0;
            speedY = 1;
        }
        else if (e.code == "ArrowLeft" && speedX != 1) 
        {
            //If left arrow key pressed
            speedX = -1;
            speedY = 0;
        }
        else if (e.code == "ArrowRight" && speedX != -1) 
        { 
            //If Right arrow key pressed
            speedX = 1;
            speedY = 0;
        }

        if (e.code == "SpaceBar")
        {
            isPaused = !isPaused;
        }
    }

    // Randomly place food
    function placeFood() 
    {
        // in x coordinates.
        foodX = Math.floor(Math.random() * total_col) * blockSize; 
        
        //in y coordinates.
        foodY = Math.floor(Math.random() * total_row) * blockSize; 
    }