---
titolo: Processes, containers and virtual machines
obiettivo: Follow the boundaries of isolation from the processor to the kernel, prove Popek and Goldberg’s condition for building a virtual machine, understand why the x86 did not meet it, and tell what separates a container from what separates a virtual machine.
simbolo: livelli
fonti: G. J. Popek, R. P. Goldberg, Formal Requirements for Virtualizable Third Generation Architectures, Communications of the ACM 17 (7), 1974 | J. S. Robin, C. E. Irvine, Analysis of the Intel Pentium’s Ability to Support a Secure Virtual Machine Monitor, USENIX Security Symposium, 2000 | Docker, Docker Engine security | R. Anderson, Security Engineering, 3rd ed., 2020, §§6.2.11, 6.2.12, 6.3, 6.3.1 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., 2024, §12.8
---
In the Dialogue Concerning the Two Chief World Systems Galileo invites the reader to shut himself up with some friends in the cabin below deck of a large ship, with flies and butterflies, a bowl of water with some small fish and a little bucket dripping into a vessel placed lower down. As long as the ship moves with uniform motion, none of these observations reveals whether it is sailing or standing still. The passage describes exactly the property we shall ask of a virtual machine: a program running in it must not be able to tell, with its own instructions, the cabin from dry land. Galileo found his property in the laws of motion; that of the virtual machine depends on the processor’s instruction set, and we shall see that a single revealing experiment is enough to break it.

The reference monitor of the previous lessons assumes that a program cannot bypass it. The processor is what guarantees it. Anderson recalls that the early large IBM computers had two states, authorised and unauthorised, and that only the first could change the registers delimiting a program’s memory. Multics introduced rings of protection, nested levels of privilege; the Intel 80286 brought them to personal computers, with gates that allow controlled passage to a more privileged level. A process, in the operating-system sense, is a program confined to its own memory by the processor, which asks the kernel for everything else.

## The virtual machine {#virtuale}

In the 1960s IBM already partitioned a single computer into several virtual machines, each with its own operating system. In 1974 Gerald Popek and Robert Goldberg gave the problem its rigorous form. A **virtual machine monitor** must guarantee three properties: *equivalence*, so that a program behaves as on the real machine; *resource control*, so that the guest cannot use what the monitor has not assigned to it; *efficiency*, so that almost all instructions run directly on the processor. An instruction is **privileged** if in user mode it causes a trap, that is, it passes control to the most privileged level; it is **sensitive** if it changes the mode or the assigned resources, or if its effect depends on them.

**Proposition (Popek and Goldberg).** On a machine with a user mode and a supervisor mode, if every sensitive instruction is privileged, a monitor with the three properties can be built.

*Proof.* The monitor keeps a virtual state for the guest, namely the mode the guest believes it has and the memory region it believes it has delimited, and runs it in user mode, inside a real region obtained by composing the guest’s region with its own. We reason by induction on the instructions executed, with the invariant: the guest’s memory holds what it would hold on the real machine, started from the same state and arrived at the virtual state. An instruction that is not sensitive neither reads nor changes the mode and the region, and its addresses go through the composition: executed directly, it has the same effect. A sensitive instruction is privileged, and in user mode it causes a trap: the monitor computes its effect on the virtual state and resumes the guest. In both cases the invariant is preserved, and this is equivalence. The guest never runs in supervisor mode, so the resources stay under the monitor’s control. Instructions that are not sensitive, almost all of them, run on the processor: this is efficiency.

∎

The condition is sufficient, and the x86 shows what happens when it is missing. In 2000 John Robin and Cynthia Irvine counted seventeen Pentium instructions that are sensitive and not privileged. One is `POPF`, which restores the processor’s status bits: executed in user mode, it leaves unchanged, without any trap, the bit that enables interrupts. A guest system that uses it to suspend interrupts believes it has done so, and the monitor does not know. Other instructions on the list, such as `SIDT`, deliver in user mode the contents of a register the processor has in a single copy, and the guest reads there the value that belongs to the monitor. It is the experiment Galileo declared impossible in his cabin: from inside, the passenger discovers that the ship is moving. VMware got around the problem by rewriting the guest’s instructions on the fly, Xen in 2003 by modifying the guest systems; since 2006 Intel processors have a dedicated mode for the monitor, below the kernel’s level, and an operating system can run unmodified at the level it was written for.

Stallings and Brown distinguish the monitor that runs directly on the hardware from the one that runs as a program inside an operating system: the first adds fewer layers between the guest and the machine. Anderson adds that the argument in favour of monitors, code smaller than an operating system and easier to review, has to be checked against the facts.

## The container {#contenitore}

Anderson defines a **container** as an isolated guest process that shares the kernel with other containers: the kernel gives each group of processes its own view of process numbers, communications and files, and filters system calls. Docker’s documentation adds that control groups limit the consumption of processor, memory and disk, and do not prevent a container from reaching the data of another. Between two containers there is therefore a single kernel, while between two virtual machines there is the monitor and each has its own.

The program that starts containers must also be seen as a deputy. Docker’s daemon runs as administrator, unless its rootless mode is chosen, and the documentation warns that only trusted people should be able to control it, because it can mount in a container any directory of the host, including the root.

```esempio
// Alice belongs to the docker group and asks the daemon, which runs as administrator, to mount a host directory in a container.

// Alice, and the daemon that starts containers.
subject alice, dockerd;
// The host's file of hashed passwords, Alice's directory and the socket for talking to the daemon.
object shadow, home, sock;
// Reading, being able to talk to the daemon through the socket, having a file mounted in one's container.
right reads, talks, mounted;

// Alice reads her own directory.
alice reads home;
// The daemon, as administrator, reads the hashed passwords.
dockerd reads shadow;
// It also reads Alice's directory.
dockerd reads home;
// Whoever belongs to the docker group can talk to the daemon.
alice talks sock;

// The daemon mounts in the container any host path it can read itself.
command start(u, f)
  if u talks sock and dockerd reads f
  then u mounted f;
// Inside the container the person is administrator, and reads what is mounted there.
command look(u, f)
  if u mounted f
  then u reads f;

// Alice must not read the hashed passwords.
never alice reads shadow;
// She must be able to work in the container on her own directory.
possible alice mounted home;
```
```uscita
never alice reads shadow | violazione 2
possible alice mounted home | possibile 1
```

The exercise asks you to correct the daemon without taking away its administrator rights. Docker also offers user namespaces, which map the container’s administrator to an ordinary user of the host; the exercise accepts this solution too. Finally, the boundary between virtual machines does not stop everything: attacks on speculative execution read memory through the shared cache, and they are the subject of the module on side channels.

## Exercise: A less powerful daemon {#demone}

Let the reader modify the program so that Alice can work in the container on her own directory without being able to read the hashed passwords. The daemon remains administrator.

```inizio
// The daemon, as administrator, mounts for group members any path it can read itself.
subject alice, dockerd;
object shadow, home, sock;
right reads, talks, mounted;

alice reads home;
dockerd reads shadow;
dockerd reads home;
alice talks sock;

command start(u, f)
  if u talks sock and dockerd reads f
  then u mounted f;
command look(u, f)
  if u mounted f
  then u reads f;

never alice reads shadow;
possible alice mounted home;
```
```soluzione
// The daemon mounts only what the requester could read on their own.

// Alice, and the daemon that starts containers.
subject alice, dockerd;
// The host's file of hashed passwords, Alice's directory and the socket for talking to the daemon.
object shadow, home, sock;
// Reading, being able to talk to the daemon through the socket, having a file mounted in one's container.
right reads, talks, mounted;

// Alice reads her own directory.
alice reads home;
// The daemon, as administrator, reads the hashed passwords.
dockerd reads shadow;
// It also reads Alice's directory.
dockerd reads home;
// Whoever belongs to the docker group can talk to the daemon.
alice talks sock;

// The daemon mounts a path only if the requester can read it.
command start(u, f)
  if u talks sock and u reads f
  then u mounted f;
// Inside the container the person is administrator, and reads what is mounted there.
command look(u, f)
  if u mounted f
  then u reads f;

// Alice must not read the hashed passwords.
never alice reads shadow;
// She must be able to work in the container on her own directory.
possible alice mounted home;
```
```sbagliata
subject alice, dockerd;
object shadow, home, sock;
right reads, talks, mounted;
alice reads home;
dockerd reads shadow;
dockerd reads home;
alice talks sock;
command start(u, f) if u talks sock and dockerd reads f and f is not shadow then u mounted f;
command look(u, f) if u mounted f then u reads f;
never alice reads shadow;
possible alice mounted home;
```
```sbagliata
subject alice, dockerd;
object shadow, home, sock;
right reads, talks, mounted;
alice reads home;
dockerd reads shadow;
dockerd reads home;
command start(u, f) if u talks sock and dockerd reads f then u mounted f;
command look(u, f) if u mounted f then u reads f;
never alice reads shadow;
possible alice mounted home;
```
```sbagliata
subject alice, dockerd;
object shadow, home, sock;
right reads, talks, mounted;
alice reads home;
dockerd reads home;
alice talks sock;
command start(u, f) if u talks sock and dockerd reads f then u mounted f;
command look(u, f) if u mounted f then u reads f;
never alice reads shadow;
possible alice mounted home;
```
```sbagliata
subject alice, dockerd;
object shadow, home, sock;
right reads, talks, mounted;
alice reads home;
dockerd reads shadow;
dockerd reads home;
alice talks sock;
command start(u, f) if u talks sock and dockerd reads f then u mounted f;
command look(u, f) if u mounted f and dockerd reads f then u reads f;
never alice reads shadow;
possible alice mounted home;
```
```suggerimento
The `start` command uses the daemon’s rights to decide what to mount. Whose rights should count?
```
```suggerimento
It is enough for `start` to require `u reads f` instead of `dockerd reads f`: it is the solution of the previous lesson. Alternatively, `look` can let the person read only what they already read on the host.
```
```regola vieta="\bis\b"
The solution must not compare file names.
```

## Question: A bug in the kernel {#nucleo}

A service can run its customers’ programs in containers or in virtual machines. A bug is discovered in the Linux kernel that lets a process become administrator. Let the reader say what whoever exploits it obtains in the two cases, and why the answer does not depend on the configuration of the containers.

```risposta
**In containers.** All the containers of the machine share the host’s kernel. Whoever exploits the bug becomes administrator of that kernel, and therefore of the host and of all the other containers: namespaces and filters are structures of the kernel itself, and fall with it.

**In virtual machines.** Every guest has its own kernel. Whoever exploits the bug becomes administrator of their own virtual machine, that is, of what they already controlled as a customer. To get out, a second bug is needed, in the monitor, which has smaller code and a narrower interface.

**Why configuration is not enough.** The configuration of containers reduces the system calls available and hence the chances of reaching the bug, and it can make the bug unreachable if it lies in a filtered call. It does not change the fact that the boundary is the kernel: if the bug is reachable, the boundary is crossed. This is why many services run the containers of different customers in different virtual machines.
```

## Problem: The price of traps {#trappole}

A guest executes instructions that cost one cycle on average; a fraction $p$ of them causes a trap that the monitor resolves in $c$ cycles. Let the reader compute the slowdown for $p = 10^{-4}$ and for $p = 10^{-3}$, with $c = 2000$, and then say how much a trap may cost at most so that, with $p = 10^{-4}$, the slowdown does not exceed 5%.

```svolgimento
**The average cost.** An instruction costs on average $(1 - p) + p\,c = 1 + p\,(c - 1)$ cycles, against one on the real machine.

**The two cases.** With $p = 10^{-4}$ we get $1 + 10^{-4} \cdot 1999 \approx 1.20$: the guest is about 20% slower. With $p = 10^{-3}$ we get $1 + 1.999 \approx 3.0$: three times slower. This is the reason for the efficiency property: the instructions that go through the monitor must be rare.

**The limit.** We need $p\,(c - 1) \le 0.05$, that is $c \le 1 + 0.05 / 10^{-4} = 501$ cycles. Processor extensions also serve this purpose: they make traps rarer, because the guest system runs at its own level and system calls do not go through the monitor.
```
