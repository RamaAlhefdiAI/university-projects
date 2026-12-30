# CPU Scheduling (Year 3 - Operating Systems)
# Compares FCFS, non-preemptive SJF, and Round Robin.
# Assumes all processes arrive at time 0.


def run_schedule(label, ordered_processes):
    if not ordered_processes:
        print(f"{label}: no processes.")
        return

    time = 0
    total_wait = 0
    print(f"{label}:")
    for name, burst in ordered_processes:
        print(f"  {name}: waiting {time}, burst {burst}")
        total_wait += time
        time += burst
    avg_wait = total_wait / len(ordered_processes)
    print(f"  Average waiting time: {avg_wait:.2f}")


def fcfs(processes):
    run_schedule("FCFS order", processes)


def sjf(processes):
    run_schedule("SJF order", sorted(processes, key=lambda p: p[1]))


def round_robin(processes, quantum=3):
    if not processes:
        print("Round Robin: no processes.")
        return
    remaining = dict(processes)
    queue = [name for name, burst in processes]
    finish = {}
    time = 0
    while queue:
        name = queue.pop(0)
        run = min(quantum, remaining[name])
        remaining[name] -= run
        time += run
        if remaining[name] > 0:
            queue.append(name)
        else:
            finish[name] = time
    print(f"Round Robin (quantum = {quantum}):")
    total_wait = 0
    for name, burst in processes:
        waiting = finish[name] - burst
        total_wait += waiting
        print(f"  {name}: waiting {waiting}, burst {burst}")
    print(f"  Average waiting time: {total_wait / len(processes):.2f}")


if __name__ == "__main__":
    processes = [("P1", 8), ("P2", 4), ("P3", 9), ("P4", 5)]
    fcfs(processes)
    print()
    sjf(processes)
    print()
    round_robin(processes)
