# tic tac toe against the computer
# AI subject project - the computer uses minimax so it never loses
# board positions are numbered 0 to 8 like this:
# 0 | 1 | 2
# 3 | 4 | 5
# 6 | 7 | 8

board = [" "] * 9


def print_board():
    for i in range(0, 9, 3):
        print(board[i], "|", board[i + 1], "|", board[i + 2])
        if i < 6:
            print("--+---+--")


def winner(b):
    lines = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]
    for a, c, d in lines:
        if b[a] != " " and b[a] == b[c] == b[d]:
            return b[a]
    if " " not in b:
        return "draw"
    return None


def minimax(b, is_max):
    result = winner(b)
    if result == "O":
        return 1
    if result == "X":
        return -1
    if result == "draw":
        return 0

    if is_max:
        best = -10
        for i in range(9):
            if b[i] == " ":
                b[i] = "O"
                best = max(best, minimax(b, False))
                b[i] = " "
        return best
    else:
        best = 10
        for i in range(9):
            if b[i] == " ":
                b[i] = "X"
                best = min(best, minimax(b, True))
                b[i] = " "
        return best


def computer_move():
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
    board[best_pos] = "O"


print("you are X, computer is O")
while winner(board) is None:
    print_board()
    pos = int(input("your move (0-8): "))
    if board[pos] != " ":
        print("that spot is taken")
        continue
    board[pos] = "X"
    if winner(board) is None:
        computer_move()

print_board()
result = winner(board)
print("draw!" if result == "draw" else f"{result} wins!")
