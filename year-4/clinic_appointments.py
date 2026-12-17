# Clinic Appointments
# Software Engineering project: a small system to book and
# cancel clinic appointments without double booking.


class Clinic:
    def __init__(self):
        self.appointments = {}  # time -> patient name

    def book(self, time, patient):
        if time in self.appointments:
            print(f"{time} is already booked.")
            return False
        self.appointments[time] = patient
        print(f"Booked {time} for {patient}.")
        return True

    def cancel(self, time):
        if time in self.appointments:
            patient = self.appointments.pop(time)
            print(f"Cancelled {time} for {patient}.")
            return True
        print(f"No appointment at {time}.")
        return False

    def show(self):
        print("Appointments:")
        for time in sorted(self.appointments):
            print(f"  {time} - {self.appointments[time]}")


if __name__ == "__main__":
    clinic = Clinic()
    clinic.book("09:00", "Sara")
    clinic.book("09:30", "Noura")
    clinic.book("09:00", "Huda")
    clinic.cancel("09:30")
    clinic.show()
