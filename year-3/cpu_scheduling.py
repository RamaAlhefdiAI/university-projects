# CPU Scheduling
# Operating Systems project: First Come First Served (FCFS)
# and Shortest Job First (SJF), with waiting time for each process.


def fcfs(processes):
    time = 0
    print("FCFS order:")
    for name, burst in processes:
        print(f"{name}: waiting {time}, burst {burst}")
        time += burst


def sjf(processes):
    time = 0
    print("SJF order:")
    for name, burst in sorted(processes, key=lambda p: p[1]):
        print(f"{name}: waiting {time}, burst {burst}")
        time += burst


if __name__ == "__main__":
    processes = [("P1", 8), ("P2", 4), ("P3", 9), ("P4", 5)]
    fcfs(processes)
    print()
    sjf(processes)
