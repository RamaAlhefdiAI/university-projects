# Subnet Calculator
# Computer Networks project: given an IP address and a prefix,
# print the network address, broadcast address, and usable hosts.
import ipaddress


def describe(ip, prefix):
    network = ipaddress.ip_network(f"{ip}/{prefix}", strict=False)
    print(f"IP address:      {ip}/{prefix}")
    print(f"Network address: {network.network_address}")
    print(f"Broadcast:       {network.broadcast_address}")
    print(f"Usable hosts:    {network.num_addresses - 2}")


if __name__ == "__main__":
    describe("192.168.1.10", 24)
    print()
    describe("10.0.0.5", 26)
