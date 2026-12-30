# Subnet Calculator (Year 3 - Computer Networks)
# Prints network address, broadcast address, and usable hosts for an IPv4 CIDR.
import ipaddress


def usable_hosts(network):
    if network.version == 4 and network.prefixlen == 32:
        return 1
    if network.version == 4 and network.prefixlen == 31:
        # RFC 3021 point-to-point link
        return 2
    return max(0, network.num_addresses - 2)


def describe(ip, prefix):
    try:
        network = ipaddress.ip_network(f"{ip}/{prefix}", strict=False)
    except ValueError as err:
        print(f"Invalid input ({ip}/{prefix}): {err}")
        return

    print(f"IP address:      {ip}/{prefix}")
    print(f"Network address: {network.network_address}")
    print(f"Broadcast:       {network.broadcast_address}")
    print(f"Usable hosts:    {usable_hosts(network)}")


if __name__ == "__main__":
    describe("192.168.1.10", 24)
    print()
    describe("10.0.0.5", 26)
    print()
    describe("192.168.1.0", 31)
    print()
    describe("192.168.1.1", 32)
