# Sorting Algorithms
# Algorithms course project: bubble sort and selection sort,
# with a small comparison of how many steps each one takes.


def bubble_sort(numbers):
    numbers = numbers[:]
    steps = 0
    for i in range(len(numbers)):
        for j in range(len(numbers) - i - 1):
            steps += 1
            if numbers[j] > numbers[j + 1]:
                numbers[j], numbers[j + 1] = numbers[j + 1], numbers[j]
    return numbers, steps


def selection_sort(numbers):
    numbers = numbers[:]
    steps = 0
    for i in range(len(numbers)):
        smallest = i
        for j in range(i + 1, len(numbers)):
            steps += 1
            if numbers[j] < numbers[smallest]:
                smallest = j
        numbers[i], numbers[smallest] = numbers[smallest], numbers[i]
    return numbers, steps


if __name__ == "__main__":
    data = [42, 7, 19, 73, 3, 58, 26]
    print("Original:", data)
    print("Bubble sort:", bubble_sort(data))
    print("Selection sort:", selection_sort(data))
