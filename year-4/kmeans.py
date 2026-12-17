# K-Means Clustering
# Data Mining project: group students by study hours and marks.
# Written by hand with plain Python, no libraries.
import math

# each point is (study hours, mark)
students = [(2, 50), (3, 55), (2, 48), (7, 85), (8, 90), (7, 88), (5, 70), (6, 75)]


def distance(a, b):
    return math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)


def kmeans(points, k=2, rounds=10):
    centers = points[:k]
    groups = [[] for _ in range(k)]

    for _ in range(rounds):
        groups = [[] for _ in range(k)]
        for point in points:
            nearest = min(range(k), key=lambda i: distance(point, centers[i]))
            groups[nearest].append(point)

        new_centers = []
        for group in groups:
            if group:
                avg_x = sum(p[0] for p in group) / len(group)
                avg_y = sum(p[1] for p in group) / len(group)
                new_centers.append((avg_x, avg_y))
            else:
                new_centers.append(centers[len(new_centers)])

        if new_centers == centers:
            break
        centers = new_centers

    return centers, groups


if __name__ == "__main__":
    centers, groups = kmeans(students)
    for i, group in enumerate(groups):
        print(f"Group {i + 1} center {centers[i]}: {group}")
