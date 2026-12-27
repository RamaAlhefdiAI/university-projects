# Sorting Algorithms
# Algorithms course project: bubble sort, selection sort and
# insertion sort, with a small comparison of how many steps
# each one takes.


def bubble_sort(numbers):
    numbers = numbers[:]
    steps = 0
    for i in range(len(numbers)):
        swapped = False
        for j in range(len(numbers) - i - 1):
            steps += 1
            if numbers[j] > numbers[j + 1]:
                numbers[j], numbers[j + 1] = numbers[j + 1], numbers[j]
                swapped = True
        # if nothing moved, the list is already sorted
        if not swapped:
            break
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


def insertion_sort(numbers):
    numbers = numbers[:]
    steps = 0
    for i in range(1, len(numbers)):
        key = numbers[i]
        j = i - 1
        while j >= 0:
            steps += 1
            if numbers[j] <= key:
                break
            numbers[j + 1] = numbers[j]
            j -= 1
        numbers[j + 1] = key
    return numbers, steps


if __name__ == "__main__":
    data = [42, 7, 19, 73, 3, 58, 26]
    print("Original:", data)
    print("Bubble sort:", bubble_sort(data))
    print("Selection sort:", selection_sort(data))
    print("Insertion sort:", insertion_sort(data))

    # insertion sort is quick when the list is nearly sorted
    nearly_sorted = [3, 7, 19, 26, 42, 58, 73]
    print("Nearly sorted, insertion sort:", insertion_sort(nearly_sorted))
