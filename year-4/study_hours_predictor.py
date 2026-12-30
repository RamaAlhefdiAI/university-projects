# Study Hours Predictor (Year 4 - Machine Learning basics)
# Simple linear regression written by hand without external libraries.

# hours studied -> mark
data = [
    (1, 45),
    (2, 55),
    (3, 62),
    (4, 70),
    (5, 76),
    (6, 82),
    (7, 88),
    (8, 92),
]


def train(dataset):
    if len(dataset) < 2:
        raise ValueError("Need at least 2 data points to fit a line.")

    n = len(dataset)
    mean_x = sum(x for x, _ in dataset) / n
    mean_y = sum(y for _, y in dataset) / n

    numerator = sum((x - mean_x) * (y - mean_y) for x, y in dataset)
    denominator = sum((x - mean_x) ** 2 for x, _ in dataset)
    if denominator == 0:
        raise ValueError("All x values are identical; cannot compute slope.")

    slope = numerator / denominator
    intercept = mean_y - slope * mean_x
    return slope, intercept


def predict(hours, slope, intercept):
    mark = slope * hours + intercept
    return max(0, min(100, mark))


if __name__ == "__main__":
    slope, intercept = train(data)
    print(f"Model: mark = {slope:.2f} * hours + {intercept:.2f}")

    for hours in [2, 4, 6, 9]:
        print(f"Studying {hours} hours -> predicted mark {predict(hours, slope, intercept):.1f}")
