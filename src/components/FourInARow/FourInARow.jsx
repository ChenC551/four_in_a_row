import {useState, useEffect} from "react";
import "./FourInARow.css";

function FourInARow() {
    const [rows, setRows] = useState("");
    const [cols, setCols] = useState("");

    const [started, setStarted] = useState(false);

    const [color1, setColor1] = useState("red");
    const [color2, setColor2] = useState("yellow");

    const colors = [
        {value: "red", name: "אדום"},
        {value: "yellow", name: "צהוב"},
        {value: "blue", name: "כחול"},
        {value: "green", name: "ירוק"},
        {value: "purple", name: "סגול"},
        {value: "orange", name: "כתום"}
    ]

    const getColorName = (value) => {
        for (let i = 0; i < colors.length; i++) {
            if (colors[i].value === value) {
                return colors[i].name;
            }
        }
    }

    // יצירת לוח המשחק
    const createBoard = () => {
        const tempBoard = [];

        for (let i = 0; i < rows; i++) {
            const row = [];

            for (let j = 0; j < cols; j++) {
                row.push({
                    value: "",
                    color: "white",
                    isWinning: false
                })
            }

            tempBoard.push(row)
        }

        return tempBoard
    }

    const [board, setBoard] = useState(createBoard);
    const [player, setPlayer] = useState("X");
    const [winner, setWinner] = useState(null);
    const [seconds, setSeconds] = useState(10);

    // טיפול בלחיצה על עמודה
    const handelClick = (colIndex) => {

        if (winner !== null) {
            return;
        }

        for (let i = board.length - 1; i >= 0; i--) {

            if (board[i][colIndex].value === "") {

                const newBoard = [];

                for (let r = 0; r < board.length; r++) {
                    const row = [];

                    for (let c = 0; c < board[r].length; c++) {
                        row.push({
                            value: board[r][c].value,
                            color: board[r][c].color,
                            isWinning: board[r][c].isWinning
                        })
                    }

                    newBoard.push(row);
                }
                newBoard[i][colIndex].value = player;

                newBoard[i][colIndex].color =
                    player === "X" ? color1 : color2;

                if (checkWinner(newBoard)) {
                    setWinner(player);
                } else {
                    setPlayer(player === "X" ? "O" : "X");
                }

                setBoard(newBoard);
                setSeconds(10);

                return;
            }
        }
    }

    // בדיקת ניצחון
    const checkWinner = (newBoard) => {

        for (let i = 0; i < newBoard.length; i++) {
            for (let j = 0; j < newBoard[i].length; j++) {

                const value = newBoard[i][j].value;

                if (value === "") {
                    continue;
                }

                // בדיקה אופקית
                if (j + 3 < newBoard[i].length &&
                    value === newBoard[i][j+1].value &&
                    value === newBoard[i][j+2].value &&
                    value === newBoard[i][j+3].value) {

                    for (let k = 0; k < 4; k++) {
                        newBoard[i][j+k].isWinning = true;
                    }

                    return true;
                }

                // בדיקה אנכית
                if (i + 3 < newBoard.length &&
                    value === newBoard[i+1][j].value &&
                    value === newBoard[i+2][j].value &&
                    value === newBoard[i+3][j].value) {

                    for (let k = 0; k < 4; k++) {
                        newBoard[i+k][j].isWinning = true;
                    }

                    return true;
                }

                // אלכסון יורד
                if (i + 3 < newBoard.length &&
                    j + 3 < newBoard[i].length &&
                    value === newBoard[i+1][j+1].value &&
                    value === newBoard[i+2][j+2].value &&
                    value === newBoard[i+3][j+3].value) {

                    for (let k = 0; k < 4; k++) {
                        newBoard[i+k][j+k].isWinning = true;
                    }

                    return true;
                }

                // אלכסון עולה
                if (i >= 3 &&
                    j + 3 < newBoard[i].length &&
                    value === newBoard[i-1][j+1].value &&
                    value === newBoard[i-2][j+2].value &&
                    value === newBoard[i-3][j+3].value) {

                    for (let k = 0; k < 4; k++) {
                        newBoard[i-k][j+k].isWinning = true;
                    }

                    return true;
                }
            }
        }

        return false;
    }

    // התחלת משחק
    const startGame = () => {

        if (rows < 4 || rows > 20 ||
            cols < 4 || cols > 20 ||
            !Number.isInteger(Number(rows)) ||
            !Number.isInteger(Number(cols)) ||
            color1 === color2) {
            return;
        }

        setBoard(createBoard);
        setWinner(null);
        setPlayer("X");
        setSeconds(10);
        setStarted(true);
    }

    // חזרה למסך ההגדרות
    const newGame = () => {
        setWinner(null);
        setPlayer("X");
        setSeconds(10);
        setStarted(false);
    }

    // בדיקה אם הלוח מלא
    const isFull = () => {

        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board[i].length; j++) {

                if (board[i][j].value === "") {
                    return false;
                }
            }
        }

        return true;
    }

    const full = isFull();

    // הגבלת זמן התור ל-10 שניות
    useEffect(() => {

        if (!started || winner !== null || full) {
            return;
        }

        const timerId = setTimeout(() => {

            if (seconds === 1) {
                setPlayer(player === "X" ? "O" : "X");
                setSeconds(10);
            } else {
                setSeconds(seconds - 1);
            }

        }, 1000);

        return () => {
            clearTimeout(timerId);
        }

    }, [seconds, player, started, winner, full]);

    // מסך ההגדרות לפני המשחק
    if (!started) {
        return (
            <main className="game" dir="rtl">

                <h1>ארבע בשורה</h1>
                <br/>
                <br/>

                <h2>הוראות המשחק</h2>

                <p>המשחק מיועד לשני שחקנים.</p>

                <p>כל שחקן בתורו בוחר עמודה ומפיל לתוכה אסימון.</p>

                <p>מטרת המשחק היא ליצור רצף של ארבעה אסימונים
                    באותו צבע, במאוזן, במאונך או באלכסון.</p>

                <p>השחקן הראשון שיוצר רצף מנצח במשחק.</p>

                <br/>
                <br/>


                <h2>יכולות נוספות במשחק</h2>

                <p>בחירת גודל הלוח (הגבלה ל4–20 שורות ועמודות).</p>

                <p>בחירת צבע שונה לכל שחקן.</p>

                <p>הגבלת זמן התור ל10 שניות.</p>

                <p>אנימציית נפילת האסימון.</p>
                <br/>
                <br/>

                <h2>הגדרות המשחק</h2><div className="settings-row">

                <div>
                    <label>מספר שורות (4–20):</label>

                    <input
                        type="number"
                        min="4"
                        max="20"
                        value={rows}
                        onChange={(e) => setRows(e.target.value)}
                    />
                </div>

                <div>
                    <label>מספר עמודות (4–20):</label>

                    <input
                        type="number"
                        min="4"
                        max="20"
                        value={cols}
                        onChange={(e) => setCols(e.target.value)}
                    />
                </div>

            </div>

                <div className="settings-row">

                    <div>
                        <label>צבע השחקן הראשון:</label>

                        <select
                            value={color1}
                            onChange={(e) => setColor1(e.target.value)}>

                            {
                                colors.map((color) => {
                                    return (
                                        <option
                                            key={color.value}
                                            value={color.value}
                                            disabled={color.value === color2}>

                                            {color.name}

                                        </option>
                                    )
                                })
                            }

                        </select>
                    </div>

                    <div>
                        <label>צבע השחקן השני:</label>

                        <select
                            value={color2}
                            onChange={(e) => setColor2(e.target.value)}>

                            {
                                colors.map((color) => {
                                    return (
                                        <option
                                            key={color.value}
                                            value={color.value}
                                            disabled={color.value === color1}>

                                            {color.name}

                                        </option>
                                    )
                                })
                            }

                        </select>
                    </div>

                </div>

                <button
                    className="action-button"
                    onClick={startGame}
                    disabled={
                        rows < 4 || rows > 20 ||
                        cols < 4 || cols > 20 ||
                        !Number.isInteger(Number(rows)) ||
                        !Number.isInteger(Number(cols))

                    }>

                    התחלת משחק

                </button>

            </main>
        );
    }

    // מסך המשחק
    return (
        <main className="game" dir="rtl">
            <br/>
            <h1>ארבע בשורה</h1>
            <br/>

            <p>
                לחצו על אחת העמודות כדי להניח אסימון</p>
            <br/>
            {
                winner === null && !full &&

                <h2>
                    תור השחקן: {getColorName(

                    player === "X" ? color1 : color2
                )}

                </h2>
            }

            {
                winner === null && !full &&
                <h3>
                    הזמן שנותר לתור: {seconds} שניות
                </h3>
            }

            {
                winner === null && full &&
                <h2>אין מנצח</h2>
            }

            {
                winner !== null &&
                <h2>
                    השחקן המנצח: {getColorName(
                    winner === "X" ? color1 : color2
                )}
                </h2>
            }

            <div className="board-container">

                <table className="game-board" dir="ltr">

                    <tbody>

                    {
                        board.map((row, rowIndex) => {
                            return (
                                <tr key={rowIndex}>

                                    {
                                        row.map((cell, colIndex) => {
                                            return (
                                                <td
                                                    key={colIndex}
                                                    style={{
                                                        backgroundColor:
                                                            cell.isWinning
                                                                ? "green" : ""
                                                    }}>

                                                    <button
                                                        onClick={() =>
                                                            handelClick(colIndex)
                                                        }

                                                        className={
                                                            cell.value !== ""
                                                                ? "falling-disc"
                                                                : ""
                                                        }

                                                        style={{
                                                            backgroundColor:
                                                            cell.color,

                                                            outline:
                                                                cell.isWinning
                                                                    ? "3px solid white"
                                                                    : "",

                                                            "--fall-distance":
                                                                `${-(rowIndex + 1) * 70}px`
                                                        }}>
                                                    </button>

                                                </td>
                                            )
                                        })
                                    }

                                </tr>
                            )
                        })
                    }

                    </tbody>

                </table>

            </div>

            <button
                className="action-button"
                onClick={newGame}>

                משחק חדש

            </button>

        </main>
    );
}

export default FourInARow;