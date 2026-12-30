# K-Means Clustering (Year 4 - Data Mining)
# Groups students by study hours and marks using plain Python.
import math

# each point is (study hours, mark)
students = [(2, 50), (3, 55), (2, 48), (7, 85), (8, 90), (7, 88), (5, 70), (6, 75)]


def distance(a, b):
    return math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)


def kmeans(points, k=2, rounds=10):
    if not points:
        raise ValueError("points list cannot be empty.")
    if k < 1 or k > len(points):
        raise ValueError("k must be between 1 and the number of points.")

    # Pick unique initial points when possible so two centers don't start identical
    centers = []
    for p in points:
        if p not in centers:
            centers.append(p)
        if len(centers) == k:
            break
    while len(centers) < k:
        centers.append(points[len(centers)])

    groups = [[] for _ in range(k)]

    for _ in range(rounds):
        groups = [[] for _ in range(k)]
        for point in points:
            nearest = min(range(k), key=lambda i: distance(point, centers[i]))
            groups[nearest].append(point)

        new_centers = []
        for idx, group in enumerate(groups):
            if group:
                avg_x = sum(p[0] for p in group) / len(group)
                avg_y = sum(p[1] for p in group) / len(group)
                new_centers.append((avg_x, avg_y))
            else:
                new_centers.append(centers[idx])

        if new_centers == centers:
            break
        centers = new_centers

    return centers, groups


if __name__ == "__main__":
    for k in (2, 3):
        print(f"k = {k}")
        centers, groups = kmeans(students, k=k)
        for i, group in enumerate(groups):
            print(f"  Group {i + 1} ({len(group)} students) "
                  f"center ({centers[i][0]:.2f}, {centers[i][1]:.2f}): {group}")
        print()
