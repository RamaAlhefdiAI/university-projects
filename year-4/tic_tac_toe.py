# Tic Tac Toe with Minimax (Year 4 - Artificial Intelligence)
# You play X, the computer plays O and never loses.
# Positions are numbered 0 to 8:
# 0 | 1 | 2
# 3 | 4 | 5
# 6 | 7 | 8


def print_board(board):
    for i in range(0, 9, 3):
        print(board[i], "|", board[i + 1], "|", board[i + 2])
        if i < 6:
            print("--+---+--")


def winner(board):
    lines = [(0, 1, 2), (3, 4, 5), (6, 7, 8),
             (0, 3, 6), (1, 4, 7), (2, 5, 8),
             (0, 4, 8), (2, 4, 6)]
    for a, b, c in lines:
        if board[a] != " " and board[a] == board[b] == board[c]:
            return board[a]
    if " " not in board:
        return "draw"
    return None


def minimax(board, is_max):
    result = winner(board)
    if result == "O":
        return 1
    if result == "X":
        return -1
    if result == "draw":
        return 0

    if is_max:
        best = -10
        for i in range(9):
            if board[i] == " ":
                board[i] = "O"
                best = max(best, minimax(board, False))
                board[i] = " "
        return best

    best = 10
    for i in range(9):
        if board[i] == " ":
            board[i] = "X"
            best = min(best, minimax(board, True))
            board[i] = " "
    return best


def computer_move(board):
    best_score = -10
    best_pos = None
    for i in range(9):
        if board[i] == " ":
            board[i] = "O"
            score = minimax(board, False)
            board[i] = " "
            if score > best_score:
                best_score = score
                best_pos = i
    if best_pos is not None:
        board[best_pos] = "O"


def ask_move(board):
    while True:
        raw = input("Your move (0-8): ").strip()
        try:
            pos = int(raw)
        except ValueError:
            print("Enter a number between 0 and 8.")
            continue

        if pos < 0 or pos > 8:
            print("Position must be between 0 and 8.")
            continue
        if board[pos] != " ":
            print("That spot is already taken.")
            continue
        return pos


def main():
    board = [" "] * 9
    print("You are X, computer is O.")
    while winner(board) is None:
        print_board(board)
        pos = ask_move(board)
        board[pos] = "X"
        if winner(board) is None:
            computer_move(board)

    print_board(board)
    result = winner(board)
    print("Draw!" if result == "draw" else f"{result} wins!")


if __name__ == "__main__":
    main()
