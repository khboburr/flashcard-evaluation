import { A, G as G_1, H as H_1, q, J } from "../main.jsx";
const notes = [
    {
        set_id: "E01",
        topic: "Momentum and center of mass",
        subject: "Physics",
        notes: `## Momentum of a particle

A particle of mass $m$ moving with velocity $\\vec{v}$ has **momentum**

$$\\vec{p} = m\\vec{v}$$

Momentum is a vector. It points in the same direction as the velocity, and its magnitude is the product of the mass and the speed. Because velocity depends on the observer, momentum also depends on the reference frame in which it is measured. The SI unit is $\\mathrm{kg\\cdot m\\cdot s^{-1}}$. This combination of units has no special name.

## Impulse

When a net force acts on a particle for a time interval $\\Delta t$, the momentum of the particle changes. The **impulse** delivered is

$$\\vec{I} = \\vec{F}_{\\text{ave}}\\,\\Delta t = \\Delta\\vec{p}$$

A small force acting for a long time can deliver the same impulse as a large force acting briefly.

## Systems of particles

For a system of $N$ particles the total momentum is the vector sum

$$\\vec{p}_{\\text{sys}} = \\sum_{i=1}^{N} m_i\\vec{v}_i$$

Internal forces come in equal and opposite pairs, so they cancel in the sum. Only external forces change the momentum of the system:

$$\\vec{F}_{\\text{ext}} = \\frac{d\\vec{p}_{\\text{sys}}}{dt}$$

If the net external force is zero, the system is **isolated** and its total momentum is constant.

## Center of mass

The center of mass is the mass-weighted average position of the system:

$$\\vec{R}_{\\text{cm}} = \\frac{1}{M}\\sum_{i=1}^{N} m_i\\vec{r}_i, \\qquad M = \\sum_{i=1}^{N} m_i$$

The total momentum equals the total mass times the velocity of the center of mass, $\\vec{p}_{\\text{sys}} = M\\vec{V}_{\\text{cm}}$. The center of mass therefore moves as if all the mass were concentrated there and all external forces acted at that point.`
    },
    {
        set_id: "E02",
        topic: "Work and kinetic energy",
        subject: "Physics",
        notes: `## Work done by a constant force

When a constant force $\\vec{F}$ acts on an object that undergoes a displacement $\\vec{d}$, the **work** done by the force is

$$W = \\vec{F}\\cdot\\vec{d} = Fd\\cos\\theta$$

where $\\theta$ is the angle between the force and the displacement. Work is a scalar. Its SI unit is the joule, $1\\ \\mathrm{J} = 1\\ \\mathrm{N\\cdot m}$.

- If the force has a component along the displacement, the work is positive.
- If the force opposes the displacement, the work is negative.
- A force perpendicular to the displacement does no work.

## Work done by a varying force

If the force changes along a straight path, the work is the area under the force–position graph:

$$W = \\int_{x_i}^{x_f} F_x\\,dx$$

For an ideal spring with force $F_x = -kx$, the work done by the spring as it moves from $x_i$ to $x_f$ is $W = \\tfrac{1}{2}kx_i^2 - \\tfrac{1}{2}kx_f^2$.

## Kinetic energy

The **kinetic energy** of an object of mass $m$ moving at speed $v$ is

$$K = \\tfrac{1}{2}mv^2$$

Kinetic energy is never negative and does not depend on the direction of motion.

## Work–kinetic energy theorem

The net work done on an object equals the change in its kinetic energy:

$$W_{\\text{net}} = \\Delta K = \\tfrac{1}{2}mv_f^2 - \\tfrac{1}{2}mv_i^2$$

Positive net work speeds the object up. Negative net work slows it down.

## Power

Power is the rate at which work is done, $P = dW/dt = \\vec{F}\\cdot\\vec{v}$. It is measured in watts, $1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}$.`
    },
    {
        set_id: "E03",
        topic: "Newton's laws of motion",
        subject: "Physics",
        notes: `## First law

An object remains at rest, or moves in a straight line at constant speed, unless a net force acts on it. Reference frames in which this law holds are called **inertial frames**. The tendency of an object to resist changes in its motion is called inertia, and mass is the measure of inertia.

## Second law

The acceleration of an object is proportional to the net force on it and inversely proportional to its mass:

$$\\vec{F}_{\\text{net}} = m\\vec{a}$$

The net force is the vector sum of all forces acting *on* the object. The SI unit of force is the newton, $1\\ \\mathrm{N} = 1\\ \\mathrm{kg\\cdot m/s^2}$. If the net force is zero, the acceleration is zero and the object is in **equilibrium**. It may still be moving at constant velocity.

## Third law

When object A exerts a force on object B, object B exerts a force on A that is equal in magnitude and opposite in direction:

$$\\vec{F}_{A\\text{ on }B} = -\\vec{F}_{B\\text{ on }A}$$

The two forces of a third-law pair always act on *different* objects, so they never cancel each other in the net force on a single object.

## Weight and mass

Mass is an intrinsic property of an object and is the same everywhere. Weight is the gravitational force on the object, $W = mg$, and depends on the local value of $g$ (about $9.8\\ \\mathrm{m/s^2}$ near the surface of the Earth).

## Free-body diagrams

To apply the second law:

1. Isolate the object of interest.
2. Draw every force acting on it as an arrow.
3. Choose coordinate axes and write $\\sum F_x = ma_x$ and $\\sum F_y = ma_y$.`
    },
    {
        set_id: "E04",
        topic: "Friction",
        subject: "Physics",
        notes: `## Contact forces

A surface exerts two kinds of force on an object touching it: the **normal force** $N$, perpendicular to the surface, and the **friction force** $f$, parallel to the surface. Friction opposes relative sliding, or the tendency to slide, between the two surfaces.

## Static friction

When the surfaces are not sliding, static friction adjusts to whatever value is needed to prevent motion, up to a maximum:

$$f_s \\le \\mu_s N$$

Here $\\mu_s$ is the coefficient of static friction. Static friction is therefore not a fixed value: a book resting on a level table with no horizontal push experiences zero friction.

## Kinetic friction

Once the surfaces slide, the friction force has an approximately constant magnitude

$$f_k = \\mu_k N$$

directed opposite to the relative motion. For most pairs of materials $\\mu_k < \\mu_s$, which is why it takes a larger push to start an object moving than to keep it moving.

## Properties of the coefficients

- $\\mu_s$ and $\\mu_k$ are dimensionless.
- They depend on the two materials and the condition of the surfaces.
- To a good approximation they do not depend on the area of contact or on the sliding speed.

## Inclined planes

For a block on an incline at angle $\\theta$, the normal force is $N = mg\\cos\\theta$ and the component of gravity along the incline is $mg\\sin\\theta$. The block begins to slide when

$$\\tan\\theta > \\mu_s$$

The largest angle at which the block stays at rest is called the angle of repose.`
    },
    {
        set_id: "E05",
        topic: "Context switching and scheduling",
        subject: "Operating systems",
        notes: `## Processes and the CPU

A single CPU core runs one process at a time. The operating system creates the illusion that many processes run at once by switching the CPU among them rapidly. The part of the kernel that chooses which process runs next is the **scheduler**.

## Context switch

A **context switch** saves the state of the running process and restores the state of another. The saved state includes the program counter, the stack pointer, the general-purpose registers and memory-management information. It is stored in the process control block (PCB).

A context switch is pure overhead: no user work is done while it happens. Its indirect cost is often larger than its direct cost, because the incoming process finds the CPU caches and the TLB filled with data from another process.

## Process states

- **Running**: currently executing on a CPU.
- **Ready**: able to run, waiting for a CPU.
- **Blocked**: waiting for an event such as I/O completion.

A timer interrupt lets the kernel take the CPU away from a running process. This is called **preemption**.

## Scheduling policies

- **First-come, first-served (FCFS)**: run jobs in arrival order, without preemption. A long job at the front delays every short job behind it (the convoy effect).
- **Shortest job first (SJF)**: run the job with the smallest run time first. It minimizes average turnaround time when all jobs arrive together, but it requires knowing run times in advance.
- **Round robin (RR)**: give each ready process a fixed time slice (quantum) in turn. A shorter quantum improves response time but increases context-switch overhead.

## Metrics

Turnaround time is completion time minus arrival time:

$$T_{\\text{turnaround}} = T_{\\text{completion}} - T_{\\text{arrival}}$$

Response time is the time from arrival until the job first runs:

$$T_{\\text{response}} = T_{\\text{first run}} - T_{\\text{arrival}}$$`
    },
    {
        set_id: "E06",
        topic: "System calls and kernel mode",
        subject: "Operating systems",
        notes: `## Two privilege levels

Processors provide at least two modes of execution. In **user mode** a program cannot execute privileged instructions, such as those that access I/O devices directly or change the page tables. In **kernel mode** all instructions are allowed. Application code runs in user mode. The operating system kernel runs in kernel mode.

This separation protects the system: a faulty or malicious application cannot corrupt the kernel or other processes.

## System calls

An application requests a service from the kernel through a **system call**. Examples include \`read\`, \`write\`, \`open\`, \`fork\` and \`exec\`. A system call looks like a function call, but it transfers control into the kernel:

1. The program places the system-call number and arguments in agreed registers.
2. It executes a special **trap** instruction.
3. The CPU switches to kernel mode and jumps to a handler whose address the kernel registered in the trap table at boot time.
4. The kernel validates the arguments, performs the service and places a return value in a register.
5. A return-from-trap instruction switches back to user mode and resumes the program.

The application cannot choose which kernel address to jump to. It can only name a service by number, and this is what keeps the kernel in control.

## Traps, exceptions and interrupts

- A **trap** is raised deliberately by a program to make a system call.
- An **exception** is raised by an error in the running program, such as division by zero or an invalid memory access.
- An **interrupt** is raised by a hardware device, such as a timer or a disk, and is unrelated to the instruction currently executing.

All three cause a switch to kernel mode and are dispatched through the trap table.

## Cost

A system call is slower than an ordinary function call, because the CPU must change mode and save and restore registers. Programs therefore batch work where they can, for example by buffering output before calling \`write\`.`
    },
    {
        set_id: "E07",
        topic: "Locks and mutual exclusion",
        subject: "Operating systems",
        notes: `## Race conditions

When two threads update shared data without coordination, the result can depend on the exact order in which their instructions interleave. This is a **race condition**. A statement such as \`counter = counter + 1\` is not atomic: it loads the value, adds one and stores the result, and another thread may run between those steps.

## Critical sections

A **critical section** is a piece of code that accesses shared data and must not be executed by more than one thread at a time. The property that at most one thread is inside the critical section is called **mutual exclusion**.

## Locks

A lock (or mutex) provides mutual exclusion with two operations:

- \`lock()\` acquires the lock. If another thread holds it, the caller waits.
- \`unlock()\` releases the lock so that a waiting thread can proceed.

A good lock provides mutual exclusion, fairness (each waiting thread eventually gets the lock) and low overhead.

## Building a lock

Disabling interrupts works only on a single processor and cannot be trusted to user programs. Modern locks rely on atomic hardware instructions. **Test-and-set** writes a new value to a memory location and returns the old value in a single atomic step:

\`\`\`
while (test_and_set(&flag, 1) == 1)
    ;  // spin until the lock is free
\`\`\`

A lock that waits in a loop like this is a **spin lock**. Spinning wastes CPU time when the lock is held for long, so operating systems also provide locks that put the waiting thread to sleep until the lock is free.

## Deadlock

Deadlock occurs when each thread in a group waits for a lock held by another thread in the group, so none can proceed. A common prevention technique is to make every thread acquire locks in the same global order.`
    },
    {
        set_id: "E08",
        topic: "Virtual memory and paging",
        subject: "Operating systems",
        notes: `## Address spaces

Each process sees its own **virtual address space**, a private range of addresses starting at zero. The hardware and operating system translate every virtual address to a physical address in RAM. This isolates processes from each other and lets the system run programs whose combined memory needs exceed physical memory.

## Paging

Paging divides the virtual address space into fixed-size **pages** and physical memory into **frames** of the same size, commonly 4 KB. A virtual address splits into two parts:

$$\\text{virtual address} = (\\text{virtual page number},\\ \\text{offset})$$

The offset is unchanged by translation. With a page size of $2^{12}$ bytes the offset is 12 bits. In a 32-bit address the remaining 20 bits are the virtual page number.

## Page tables

The **page table** maps each virtual page number to a physical frame number. There is one page table per process. Each page-table entry also holds control bits:

- **present**: whether the page is currently in physical memory;
- **protection**: whether the page may be read, written or executed;
- **dirty**: whether the page has been modified since it was loaded.

## The TLB

Looking up the page table on every memory access would be slow. The **translation lookaside buffer** (TLB) is a small hardware cache of recent translations. On a TLB hit the translation needs no extra memory access. On a TLB miss the page table is consulted and the result is placed in the TLB.

## Page faults

If a program touches a page whose present bit is clear, the hardware raises a **page fault**. The operating system then:

1. finds a free frame, evicting another page if necessary;
2. reads the page from disk into the frame;
3. updates the page table and restarts the instruction.

A dirty page must be written back to disk before its frame is reused. A clean page can simply be discarded.`
    }
];
const V = [
    {
        set_id: "E01",
        card_id: "R005",
        agent: "Agent A",
        front: "How is the momentum of a particle defined?",
        back: "$\\vec{p} = m\\vec{v}$: the product of its mass and its velocity."
    },
    {
        set_id: "E01",
        card_id: "R078",
        agent: "Agent A",
        front: "What is the direction of a particle's momentum?",
        back: "The same as the direction of its velocity."
    },
    {
        set_id: "E01",
        card_id: "R021",
        agent: "Agent A",
        front: "Which forces can change the total momentum of a system of particles?",
        back: "Only external forces. Internal forces come in equal and opposite pairs and cancel."
    },
    {
        set_id: "E01",
        card_id: "R075",
        agent: "Agent A",
        front: "Under what condition is the total momentum of a system constant?",
        back: "When the net external force on the system is zero (the system is isolated)."
    },
    {
        set_id: "E01",
        card_id: "R059",
        agent: "Agent A",
        front: "How is the total momentum of a system related to its center of mass?",
        back: "$\\vec{p}_{\\text{sys}} = M\\vec{V}_{\\text{cm}}$: the total mass times the velocity of the center of mass."
    },
    {
        set_id: "E01",
        card_id: "R024",
        agent: "Agent B",
        front: "What is an isolated system, and what happens to its momentum?",
        back: "A system on which the net external force is zero. Its total momentum stays constant."
    },
    {
        set_id: "E01",
        card_id: "R015",
        agent: "Agent B",
        front: "What is impulse?",
        back: "The average force multiplied by the time interval over which it acts. It equals the change in momentum."
    },
    {
        set_id: "E01",
        card_id: "R032",
        agent: "Agent B",
        front: "What are the SI units of momentum, and what are they called?",
        back: "$\\mathrm{kg\\cdot m\\cdot s^{-1}}$, which are called newtons."
    },
    {
        set_id: "E01",
        card_id: "R074",
        agent: "Agent B",
        front: "What about the center of mass?",
        back: "It is the mass-weighted average position of the particles in the system."
    },
    {
        set_id: "E01",
        card_id: "R050",
        agent: "Agent B",
        front: "Why does momentum depend on the reference frame?",
        back: "Because velocity depends on the observer, and momentum is mass times velocity."
    },
    {
        set_id: "E02",
        card_id: "R070",
        agent: "Agent A",
        front: "What is the work done by a constant force $\\vec{F}$ over a displacement $\\vec{d}$?",
        back: "$W = Fd\\cos\\theta$, where $\\theta$ is the angle between the force and the displacement."
    },
    {
        set_id: "E02",
        card_id: "R051",
        agent: "Agent A",
        front: "How much work does a force perpendicular to the displacement do?",
        back: "None. The work is zero."
    },
    {
        set_id: "E02",
        card_id: "R066",
        agent: "Agent A",
        front: "State the work–kinetic energy theorem.",
        back: "The net work done on an object equals the change in its kinetic energy: $W_{\\text{net}} = \\Delta K$."
    },
    {
        set_id: "E02",
        card_id: "R027",
        agent: "Agent A",
        front: "What is the kinetic energy of an object of mass $m$ moving at speed $v$?",
        back: "$K = \\tfrac{1}{2}mv^2$"
    },
    {
        set_id: "E02",
        card_id: "R069",
        agent: "Agent A",
        front: "How is power defined?",
        back: "The rate at which work is done, $P = dW/dt$, measured in watts."
    },
    {
        set_id: "E02",
        card_id: "R017",
        agent: "Agent C",
        front: "What is the SI unit of work?",
        back: "The joule, named after James Prescott Joule. $1\\ \\mathrm{J} = 1\\ \\mathrm{N\\cdot m}$."
    },
    {
        set_id: "E02",
        card_id: "R043",
        agent: "Agent C",
        front: "Can kinetic energy be negative?",
        back: "No. $K = \\tfrac{1}{2}mv^2$ is never negative."
    },
    {
        set_id: "E02",
        card_id: "R010",
        agent: "Agent C",
        front: "What does negative net work do to the speed of an object?",
        back: "It slows the object down."
    },
    {
        set_id: "E02",
        card_id: "R008",
        agent: "Agent C",
        front: "What is the work done by an ideal spring as it moves from $x_i$ to $x_f$?",
        back: "$W = \\tfrac{1}{2}kx_f^2 - \\tfrac{1}{2}kx_i^2$"
    },
    {
        set_id: "E02",
        card_id: "R025",
        agent: "Agent C",
        front: "How many watts is one horsepower?",
        back: "About 746 W."
    },
    {
        set_id: "E03",
        card_id: "R001",
        agent: "Agent A",
        front: "State Newton's second law.",
        back: "$\\vec{F}_{\\text{net}} = m\\vec{a}$: the net force on an object equals its mass times its acceleration."
    },
    {
        set_id: "E03",
        card_id: "R035",
        agent: "Agent A",
        front: "What is an inertial frame?",
        back: "A reference frame in which Newton's first law holds."
    },
    {
        set_id: "E03",
        card_id: "R038",
        agent: "Agent A",
        front: "Why do the two forces of a third-law pair never cancel?",
        back: "They act on different objects, so they never appear together in the net force on one object."
    },
    {
        set_id: "E03",
        card_id: "R052",
        agent: "Agent A",
        front: "How does weight differ from mass?",
        back: "Mass is intrinsic and the same everywhere. Weight is the gravitational force $mg$ and depends on the local value of $g$."
    },
    {
        set_id: "E03",
        card_id: "R063",
        agent: "Agent A",
        front: "Is an object in equilibrium necessarily at rest?",
        back: "No. Zero net force means zero acceleration, so it may be moving at constant velocity."
    },
    {
        set_id: "E03",
        card_id: "R080",
        agent: "Agent C",
        front: "What does Newton's first law say?",
        back: "An object at rest stays at rest, and a moving object gradually comes to rest, unless a net force acts on it."
    },
    {
        set_id: "E03",
        card_id: "R054",
        agent: "Agent C",
        front: "What is one newton in SI base units?",
        back: "$1\\ \\mathrm{N} = 1\\ \\mathrm{kg\\cdot m/s^2}$"
    },
    {
        set_id: "E03",
        card_id: "R079",
        agent: "Agent C",
        front: "Who formulated the three laws of motion, and when?",
        back: "Isaac Newton, in the *Principia* of 1687."
    },
    {
        set_id: "E03",
        card_id: "R055",
        agent: "Agent C",
        front: "What are the steps for applying the second law with a free-body diagram?",
        back: "Isolate the object, draw every force acting on it, choose axes and write $\\sum F = ma$ along each axis."
    },
    {
        set_id: "E03",
        card_id: "R077",
        agent: "Agent C",
        front: "What is the value of $g$ near the surface of the Earth?",
        back: "About $9.8\\ \\mathrm{m/s^2}$."
    },
    {
        set_id: "E04",
        card_id: "R013",
        agent: "Agent B",
        front: "What is the maximum static friction force, and what is the kinetic friction force?",
        back: "$f_{s,\\max} = \\mu_s N$ and $f_k = \\mu_k N$."
    },
    {
        set_id: "E04",
        card_id: "R068",
        agent: "Agent B",
        front: "In which direction does friction act?",
        back: "Parallel to the surface, opposing sliding or the tendency to slide."
    },
    {
        set_id: "E04",
        card_id: "R041",
        agent: "Agent B",
        front: "What do the coefficients of friction depend on?",
        back: "The two materials and the area of contact between them."
    },
    {
        set_id: "E04",
        card_id: "R064",
        agent: "Agent B",
        front: "Why is it harder to start an object sliding than to keep it sliding?",
        back: "For most pairs of materials $\\mu_k < \\mu_s$, so the maximum static friction is larger than the kinetic friction."
    },
    {
        set_id: "E04",
        card_id: "R053",
        agent: "Agent B",
        front: "What is the angle of repose?",
        back: "The largest incline angle at which a block stays at rest."
    },
    {
        set_id: "E04",
        card_id: "R019",
        agent: "Agent A",
        front: "How large is the static friction on an object at rest on a level surface with no horizontal push?",
        back: "Zero. Static friction only takes the value needed to prevent sliding."
    },
    {
        set_id: "E04",
        card_id: "R016",
        agent: "Agent A",
        front: "What is the magnitude of the kinetic friction force?",
        back: "$f_k = \\mu_k N$"
    },
    {
        set_id: "E04",
        card_id: "R060",
        agent: "Agent A",
        front: "What are the units of the coefficients of friction?",
        back: "None. They are dimensionless."
    },
    {
        set_id: "E04",
        card_id: "R031",
        agent: "Agent A",
        front: "What is the normal force on a block resting on an incline at angle $\\theta$?",
        back: "$N = mg\\cos\\theta$"
    },
    {
        set_id: "E04",
        card_id: "R011",
        agent: "Agent A",
        front: "Under what condition does a block on an incline begin to slide?",
        back: "When $\\tan\\theta > \\mu_s$."
    },
    {
        set_id: "E05",
        card_id: "R046",
        agent: "Agent B",
        front: "What is a context switch, and where is the saved state stored?",
        back: "Saving the state of the running process and restoring the state of another. The state is stored in the process control block (PCB)."
    },
    {
        set_id: "E05",
        card_id: "R018",
        agent: "Agent B",
        front: "What is the convoy effect?",
        back: "Under FCFS, a long job at the front of the queue delays every short job behind it."
    },
    {
        set_id: "E05",
        card_id: "R023",
        agent: "Agent B",
        front: "How does round robin work, and what is the trade-off in choosing the quantum?",
        back: "Each ready process gets a fixed time slice in turn. A shorter quantum improves response time but increases context-switch overhead."
    },
    {
        set_id: "E05",
        card_id: "R009",
        agent: "Agent B",
        front: "What are the three process states?",
        back: "Running, ready and blocked."
    },
    {
        set_id: "E05",
        card_id: "R006",
        agent: "Agent B",
        front: "What happens during scheduling?",
        back: "The scheduler chooses which process runs next."
    },
    {
        set_id: "E05",
        card_id: "R056",
        agent: "Agent C",
        front: "What is preemption?",
        back: "The kernel taking the CPU away from a running process, made possible by a timer interrupt."
    },
    {
        set_id: "E05",
        card_id: "R026",
        agent: "Agent C",
        front: "Which scheduling policy minimizes average turnaround time when all jobs arrive together?",
        back: "Shortest job first (SJF)."
    },
    {
        set_id: "E05",
        card_id: "R047",
        agent: "Agent C",
        front: "How long does a context switch take on a modern CPU?",
        back: "Typically a few microseconds."
    },
    {
        set_id: "E05",
        card_id: "R048",
        agent: "Agent C",
        front: "How is response time defined?",
        back: "Completion time minus arrival time."
    },
    {
        set_id: "E05",
        card_id: "R071",
        agent: "Agent C",
        front: "Why can the indirect cost of a context switch exceed its direct cost?",
        back: "The incoming process finds the CPU caches and the TLB filled with data from another process."
    },
    {
        set_id: "E06",
        card_id: "R061",
        agent: "Agent C",
        front: "What is a program unable to do in user mode?",
        back: "Execute privileged instructions, such as accessing I/O devices directly or changing the page tables."
    },
    {
        set_id: "E06",
        card_id: "R058",
        agent: "Agent C",
        front: "Which instruction enters the kernel for a system call on x86-64?",
        back: "The `syscall` instruction."
    },
    {
        set_id: "E06",
        card_id: "R030",
        agent: "Agent C",
        front: "What is the difference between a trap, an exception and an interrupt?",
        back: "A trap is raised deliberately to make a system call, an exception is raised by an error in the program, and an interrupt is raised by a hardware device."
    },
    {
        set_id: "E06",
        card_id: "R033",
        agent: "Agent C",
        front: "Where does the CPU find the address of the system-call handler?",
        back: "In the trap table, which the application sets up when it starts."
    },
    {
        set_id: "E06",
        card_id: "R034",
        agent: "Agent C",
        front: "Why is a system call slower than an ordinary function call?",
        back: "The CPU must change mode and save and restore registers."
    },
    {
        set_id: "E06",
        card_id: "R076",
        agent: "Agent A",
        front: "What is a system call?",
        back: "A request from an application for a service from the kernel."
    },
    {
        set_id: "E06",
        card_id: "R029",
        agent: "Agent A",
        front: "In which mode does application code run?",
        back: "User mode."
    },
    {
        set_id: "E06",
        card_id: "R037",
        agent: "Agent A",
        front: "Why can an application not choose which kernel address a system call jumps to?",
        back: "It can only name a service by number. The handler address comes from the trap table that the kernel set up, which keeps the kernel in control."
    },
    {
        set_id: "E06",
        card_id: "R067",
        agent: "Agent A",
        front: "What raises an interrupt?",
        back: "A hardware device, such as a timer or a disk."
    },
    {
        set_id: "E06",
        card_id: "R044",
        agent: "Agent A",
        front: "What does the return-from-trap instruction do?",
        back: "It switches the CPU back to user mode and resumes the program."
    },
    {
        set_id: "E07",
        card_id: "R003",
        agent: "Agent A",
        front: "What is a race condition?",
        back: "A situation where the result depends on the order in which threads' instructions interleave when they update shared data."
    },
    {
        set_id: "E07",
        card_id: "R020",
        agent: "Agent A",
        front: "What is mutual exclusion?",
        back: "The property that at most one thread is inside a critical section at a time."
    },
    {
        set_id: "E07",
        card_id: "R042",
        agent: "Agent A",
        front: "What does the test-and-set instruction do?",
        back: "It atomically writes a new value to a memory location and returns the old value."
    },
    {
        set_id: "E07",
        card_id: "R028",
        agent: "Agent A",
        front: "What is a spin lock?",
        back: "A lock that waits by testing in a loop until the lock becomes free."
    },
    {
        set_id: "E07",
        card_id: "R012",
        agent: "Agent A",
        front: "How does a global lock order help prevent deadlock?",
        back: "If every thread acquires locks in the same order, threads cannot end up waiting for each other in a cycle."
    },
    {
        set_id: "E07",
        card_id: "R062",
        agent: "Agent B",
        front: "Why is `counter = counter + 1` not atomic, and what can go wrong?",
        back: "It loads the value, adds one and stores the result. Another thread can run between those steps, so an update can be lost."
    },
    {
        set_id: "E07",
        card_id: "R014",
        agent: "Agent B",
        front: "What are the properties of a good lock?",
        back: "Mutual exclusion, fairness and low overhead."
    },
    {
        set_id: "E07",
        card_id: "R049",
        agent: "Agent B",
        front: "What do `lock()` and `unlock()` do?",
        back: "`lock()` acquires the lock, waiting if another thread holds it. `unlock()` releases it so a waiting thread can proceed."
    },
    {
        set_id: "E07",
        card_id: "R040",
        agent: "Agent B",
        front: "Why not disable interrupts?",
        back: "It works only on a single processor and cannot be trusted to user programs."
    },
    {
        set_id: "E07",
        card_id: "R072",
        agent: "Agent B",
        front: "What is deadlock?",
        back: "When threads run slowly because they spend their time spinning on a lock."
    },
    {
        set_id: "E08",
        card_id: "R036",
        agent: "Agent B",
        front: "What is the difference between a page and a frame?",
        back: "A page is a fixed-size unit of the virtual address space. A frame is a unit of physical memory of the same size."
    },
    {
        set_id: "E08",
        card_id: "R057",
        agent: "Agent B",
        front: "What is the TLB, and what happens on a TLB miss?",
        back: "A small hardware cache of recent address translations. On a miss the page table is consulted and the result is placed in the TLB."
    },
    {
        set_id: "E08",
        card_id: "R045",
        agent: "Agent B",
        front: "How many bits is the offset when pages are 4 KB?",
        back: "12 bits, because $2^{12}$ bytes = 4 KB."
    },
    {
        set_id: "E08",
        card_id: "R022",
        agent: "Agent B",
        front: "What does a page-table entry contain?",
        back: "The physical frame number and control bits such as present, protection and dirty."
    },
    {
        set_id: "E08",
        card_id: "R065",
        agent: "Agent B",
        front: "How many page tables does the system keep?",
        back: "One page table shared by all processes."
    },
    {
        set_id: "E08",
        card_id: "R039",
        agent: "Agent C",
        front: "What triggers a page fault?",
        back: "A program touching a page whose present bit is clear."
    },
    {
        set_id: "E08",
        card_id: "R073",
        agent: "Agent C",
        front: "Which page-replacement algorithm evicts the page that has gone unused for the longest time?",
        back: "Least recently used (LRU)."
    },
    {
        set_id: "E08",
        card_id: "R004",
        agent: "Agent C",
        front: "Why must a dirty page be written back to disk before its frame is reused?",
        back: "It has been modified since it was loaded, so the copy on disk is out of date."
    },
    {
        set_id: "E08",
        card_id: "R007",
        agent: "Agent C",
        front: "What does paging divide memory into?",
        back: "Pages."
    },
    {
        set_id: "E08",
        card_id: "R002",
        agent: "Agent C",
        front: "What does the operating system do to handle a page fault?",
        back: "It finds a free frame (evicting a page if necessary), reads the page from disk, updates the page table and restarts the instruction."
    }
];
const P = {
    notes,
    cards: V
};
const I = "flashcards.demo-decks.v1";
function E(c) {
    try {
        return JSON.parse(localStorage.getItem(I) ?? "{}")[c.toUpperCase()] ?? [];
    } catch  {
        return [];
    }
}
function O(c, t) {
    let e = {};
    try {
        e = JSON.parse(localStorage.getItem(I) ?? "{}");
    } catch  {}
    e[c.toUpperCase()] = t;
    try {
        localStorage.setItem(I, JSON.stringify(e));
    } catch  {
        e[c.toUpperCase()] = t.map((n)=>{
            if (n.kind === "pdf") {
                return {
                    ...n,
                    notes: ""
                };
            }
            return n;
        });
        try {
            localStorage.setItem(I, JSON.stringify(e));
        } catch  {}
    }
}
const L = "flashcards-demo-db.v3";
const S = "flashcards-demo-session";
const G = "94d7e8d34606d0e5bf60b30215d18fd2805035685e59616bec871032b932c572";
export const DEFAULT_PROMPT = [
    "You are writing flashcards for spaced-repetition study, based only on the notes below.",
    "",
    'Write {n} flashcards about "{topic}".',
    "Each card tests one idea. The question makes sense on its own. The answer is short and supported by the notes.",
    "Write maths in LaTeX between $ signs.",
    "",
    "Reply with the cards only, in this format:",
    "<card><front>question</front><back>answer</back></card>",
    "",
    "Notes:",
    "{notes}"
].join(`
`);
export const DEFAULT_SETTINGS = {
    title: "Flashcard Evaluation",
    heading: "How good are these flashcards?",
    intro: "Read the study notes, turn each flashcard over to see its answer, then score it from 0 (very bad) to 5 (very good). There are no right or wrong answers.",
    open: "yes",
    shuffle: "yes",
    cards_per_set: "10",
    import_agent: "Claude",
    student_cards: "yes",
    student_agent: "Claude",
    student_cards_n: "10",
    student_daily_limit: "5",
    student_daily_total: "200",
    followup_days: "7",
    prompt: DEFAULT_PROMPT
};
async function X() {
    const c = [
        ...new Set(P.cards.map((i)=>i.agent))
    ];
    const agents = [
        {
            id: crypto.randomUUID(),
            name: "Claude",
            service: "anthropic",
            model: "claude-sonnet-5-5",
            enabled: false
        },
        ...c.map((name)=>({
                id: crypto.randomUUID(),
                name,
                service: "manual",
                model: "",
                enabled: false
            }))
    ];
    const sets = P.notes.map((i, position)=>({
            id: i.set_id,
            topic: i.topic,
            subject: i.subject,
            source: position % 2 === 0 ? "MIT" : "student notes",
            notes: i.notes,
            url: "",
            position,
            created_at: new Date().toISOString()
        }));
    const n = P.cards.map((i, r)=>({
            id: i.card_id,
            set_id: i.set_id,
            agent: i.agent,
            front: i.front,
            back: i.back,
            created_at: new Date(Date.now() + r).toISOString()
        }));
    const a = await fetchNoteCards();
    const map = new Map;
    a.sets.forEach((i)=>{
        const id = `E${String(sets.length + 1).padStart(2, "0")}`;
        map.set(i.key, id);
        sets.push({
            id,
            topic: i.topic,
            subject: i.subject,
            source: i.source,
            notes: i.notes,
            url: i.url,
            position: sets.length,
            created_at: new Date().toISOString()
        });
    });
    const o = A(new Set(n.map((i)=>i.id)), a.cards.length);
    a.cards.forEach((i, r)=>{
        n.push({
            id: o[r],
            set_id: map.get(i.set),
            agent: i.agent,
            front: i.front,
            back: i.back,
            created_at: new Date(Date.now() + 1000 + r).toISOString()
        });
    });
    agents.push({
        id: crypto.randomUUID(),
        name: "NoteCards (rules)",
        service: "manual",
        model: "",
        enabled: false
    });
    return {
        sets,
        cards: n,
        agents,
        secrets: [],
        settings: Object.entries(DEFAULT_SETTINGS).map(([key, value])=>({
                key,
                value
            })),
        ratings: [],
        generation_log: [],
        student_generations: [],
        key_points: [],
        point_reviews: [],
        set_reviews: [],
        participants: [],
        followups: [],
        student_card_ratings: []
    };
}
export async function fetchNoteCards() {
    try {
        const c = await fetch("./notecards.json");
        if (c.ok) {
            return await c.json();
        }
    } catch  {}
    return {
        sets: [],
        cards: []
    };
}
const C = [
    "sets",
    "cards",
    "agents",
    "secrets",
    "settings",
    "ratings",
    "generation_log",
    "student_generations",
    "key_points",
    "point_reviews",
    "set_reviews",
    "participants",
    "followups",
    "student_card_ratings"
];
const ee = [
    "key_points",
    "point_reviews",
    "set_reviews",
    "participants",
    "followups",
    "student_card_ratings"
];
let D = null;
function H() {
    return new Promise((resolve, reject)=>{
        const e = indexedDB.open(L, 1);
        e.onupgradeneeded = ()=>e.result.createObjectStore("tables");
        e.onsuccess = ()=>resolve(e.result);
        e.onerror = ()=>reject(e.error);
    });
}
async function te() {
    try {
        const c = (await H()).transaction("tables").objectStore("tables");
        const t = await Promise.all(C.map((e)=>new Promise((resolve, reject)=>{
                const s = c.get(e);
                s.onsuccess = ()=>resolve(s.result);
                s.onerror = ()=>reject(s.error);
            })));
        if (t.some((e, n)=>!Array.isArray(e) && !ee.includes(C[n]))) {
            return null;
        }
        return Object.fromEntries(C.map((e, n)=>[
                e,
                Array.isArray(t[n]) ? t[n] : []
            ]));
    } catch  {
        return null;
    }
}
async function y(c, ...t) {
    try {
        const e = (await H()).transaction("tables", "readwrite");
        for (const n of t.length ? t : C){
            e.objectStore("tables").put(c[n], n);
        }
        await new Promise((resolve, reject)=>{
            e.oncomplete = ()=>resolve();
            e.onerror = ()=>reject(e.error);
        });
    } catch  {}
}
function f() {
    D ??= (async ()=>{
        const c = await te();
        if (c) {
            return c;
        }
        const t = await X();
        await y(t);
        return t;
    })();
    return D;
}
const ne = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function ae(c, t) {
    const e = Number(g(c, "followup_days") || 7);
    const map = new Map;
    for (const o of c.ratings){
        if (o.participant_id !== t) {
            continue;
        }
        const i = c.cards.find((r)=>r.id === o.card_id)?.set_id;
        if (i && (!map.has(i) || o.rated_at < map.get(i))) {
            map.set(i, o.rated_at);
        }
    }
    const a = Date.now() - e * 86400000;
    return [
        ...map
    ].filter(([o, i])=>new Date(i).getTime() <= a && !c.followups.some((r)=>r.participant_id === t && r.set_id === o)).sort((o, i)=>o[1].localeCompare(i[1])).slice(0, 5).map(([o])=>({
            id: o,
            topic: c.sets.find((r)=>r.id === o)?.topic ?? o
        }));
}
function B(c, t, e) {
    const n = c.cards.filter((s)=>s.set_id === e).sort((s, o)=>(s.created_at ?? "").localeCompare(o.created_at ?? "") || s.id.localeCompare(o.id));
    return [
        ...new Set(n.map((s)=>s.model || s.agent))
    ].sort((s, o)=>J(`${t}|${e}|${s}`) - J(`${t}|${e}|${o}`) || s.localeCompare(o)).map((s, o)=>({
            key: s,
            label: String.fromCharCode(65 + o),
            cards: n.filter((i)=>(i.model || i.agent) === s)
        }));
}
const x = (c, t)=>Object.entries(t).every(([e, n])=>c[e] === n);
const g = (c, t)=>c.settings.find((n)=>n.key === t)?.value ?? DEFAULT_SETTINGS[t] ?? "";
function se(c) {
    return A(new Set(c.cards.map((t)=>t.id)), 1)[0];
}
const F = {
    key_points: [
        "id"
    ],
    point_reviews: [
        "participant_id",
        "point_id"
    ],
    set_reviews: [
        "participant_id",
        "set_id"
    ],
    participants: [
        "participant_id"
    ],
    followups: [
        "participant_id",
        "set_id"
    ],
    sets: [
        "id"
    ],
    cards: [
        "id"
    ],
    agents: [
        "id"
    ],
    secrets: [
        "service"
    ],
    settings: [
        "key"
    ],
    ratings: [
        "participant_id",
        "card_id"
    ],
    generation_log: [
        "id"
    ],
    student_generations: [
        "id"
    ],
    student_card_ratings: [
        "participant_id",
        "deck_id",
        "card_index"
    ]
};
function M(c, t, e) {
    const n = new Date().toISOString();
    const a = {
        ...e
    };
    if (t === "cards" && !a.id) {
        a.id = se(c);
    }
    if ((t === "agents" || t === "key_points") && !a.id) {
        a.id = crypto.randomUUID();
    }
    if (t === "key_points") {
        Object.assign(a, {
            important: a.important ?? false,
            origin: a.origin ?? "ai",
            cards: a.cards ?? [],
            position: a.position ?? 0,
            created_at: a.created_at ?? n
        });
    }
    if (t === "generation_log" && !a.id) {
        a.id = Math.max(0, ...c.generation_log.map((s)=>s.id ?? 0)) + 1;
    }
    if ((t === "sets" || t === "cards" || t === "generation_log") && !a.created_at) {
        a.created_at = n;
    }
    if (t === "sets") {
        Object.assign(a, {
            topic: a.topic ?? "",
            subject: a.subject ?? "",
            source: a.source ?? "",
            notes: a.notes ?? "",
            url: a.url ?? "",
            position: a.position ?? 0
        });
    }
    return a;
}
export function demoBackend() {
    const c = (t)=>g(t, "open") !== "no";
    return {
        mode: "demo",
        async getStudy () {
            const t = await f();
            const sets = c(t) ? [
                ...t.sets
            ].sort((n, a)=>n.position - a.position || n.id.localeCompare(a.id)).map((n)=>({
                    id: n.id,
                    topic: n.topic,
                    subject: n.subject,
                    words: n.notes.trim() ? n.notes.trim().split(/\s+/).length : 0,
                    points: t.key_points.filter((a)=>a.set_id === n.id).length,
                    cards: t.cards.filter((a)=>a.set_id === n.id).sort((a, s)=>(a.created_at ?? "").localeCompare(s.created_at ?? "") || a.id.localeCompare(s.id)).map((a)=>({
                            id: a.id,
                            front: a.front,
                            back: a.back,
                            ...a.quote ? {
                                quote: a.quote
                            } : {}
                        }))
                })).filter((n)=>n.cards.length > 0) : [];
            return {
                title: g(t, "title"),
                heading: g(t, "heading"),
                intro: g(t, "intro"),
                open: c(t),
                shuffle: g(t, "shuffle") !== "no",
                student_cards: g(t, "student_cards") === "yes",
                sets
            };
        },
        async studentCards (t, e) {
            const n = await f();
            const a = (l)=>{
                throw new Error(l);
            };
            if (g(n, "student_cards") !== "yes") {
                a("Making flashcards is switched off at the moment.");
            }
            const s = new Date(Date.now() - 86400000).toISOString();
            const o = n.student_generations.filter((l)=>l.ok && (l.created_at ?? "") >= s);
            if (o.filter((l)=>l.participant_id === t).length >= Number(g(n, "student_daily_limit"))) {
                a("You have reached today's limit. Try again tomorrow.");
            }
            if (o.length >= Number(g(n, "student_daily_total"))) {
                a("Today's limit for everyone has been reached. Try again tomorrow.");
            }
            if (!e.pdf && (e.text ?? "").trim().length < 200) {
                a("These notes are too short to make flashcards from.");
            }
            const i = n.agents.find((l)=>l.name === g(n, "student_agent"));
            const r = i ? n.secrets.find((l)=>l.service === i.service)?.api_key : "";
            if (!i || i.service === "manual" || !i.model || !r) {
                a("Making flashcards is not set up yet. Please tell the research team.");
            }
            const { askModel, parseCards, fillPrompt, PDF_SOURCE_RULE, SOURCE_RULE } = await (async ()=>{
                const { askModel, parseCards, fillPrompt, PDF_SOURCE_RULE, SOURCE_RULE } = await import("../admin/ai.jsx").then((_)=>_.h);
                return {
                    askModel,
                    parseCards,
                    fillPrompt,
                    PDF_SOURCE_RULE,
                    SOURCE_RULE
                };
            })();
            const w = Math.max(1, Math.min(30, Number(g(n, "student_cards_n")) || 10));
            const $ = e.fileName.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
            const A = (l, v, b = "")=>n.student_generations.push({
                    id: n.student_generations.length + 1,
                    created_at: new Date().toISOString(),
                    participant_id: t,
                    file_name: e.fileName,
                    ok: l,
                    cards: v,
                    error: b
                });
            try {
                const l = parseCards(await askModel(i, r, fillPrompt(g(n, "prompt"), w, $, e.pdf ? "(the attached PDF)" : e.text, e.pdf ? PDF_SOURCE_RULE : SOURCE_RULE), e.pdf, 6000));
                A(true, l.length);
                const v = {
                    id: crypto.randomUUID(),
                    file_name: e.fileName,
                    kind: e.pdf ? "pdf" : "text",
                    notes: e.pdf ? `data:application/pdf;base64,${e.pdf}` : e.text ?? "",
                    cards: l,
                    created_at: new Date().toISOString()
                };
                const b = E(t);
                b.unshift(v);
                O(t, b);
                return {
                    cards: l,
                    deckId: v.id
                };
            } catch (error) {
                A(false, 0, error instanceof Error ? error.message : String(error));
                throw new Error(`Flashcards could not be made right now (${error instanceof Error ? error.message : error}).`);
            } finally{
                await y(n, "student_generations");
            }
        },
        async studentStep (t, e, step, a) {
            const s = await f();
            const o = (h)=>{
                throw new Error(h);
            };
            if (g(s, "student_cards") !== "yes") {
                o("Making flashcards is switched off at the moment.");
            }
            const i = new Date(Date.now() - 86400000).toISOString();
            const r = s.student_generations.filter((h)=>(h.created_at ?? "") >= i);
            const m = Number(g(s, "student_daily_limit"));
            if (r.filter((h)=>h.ok && (h.step ?? "save") === "save" && h.participant_id === t).length >= m) {
                o("You have reached today's limit. Try again tomorrow.");
            }
            const d = async (h, _, z = "")=>{
                s.student_generations.push({
                    id: s.student_generations.length + 1,
                    created_at: new Date().toISOString(),
                    participant_id: t,
                    file_name: e.fileName,
                    ok: h,
                    cards: _,
                    error: z,
                    step
                });
                await y(s, "student_generations");
            };
            if (step === "save") {
                const h = {
                    id: crypto.randomUUID(),
                    file_name: e.fileName,
                    kind: e.pdf ? "pdf" : "text",
                    notes: e.pdf ? `data:application/pdf;base64,${e.pdf}` : e.text ?? "",
                    cards: a.cards,
                    points: a.points,
                    created_at: new Date().toISOString()
                };
                const _ = E(t);
                _.unshift(h);
                O(t, _);
                await d(true, h.cards.length);
                return {
                    deckId: h.id
                };
            }
            if (step !== "check" && !e.pdf && (e.text ?? "").trim().length < 200) {
                o("These notes are too short to make flashcards from.");
            }
            const p = s.agents.find((h)=>h.name === g(s, "student_agent"));
            const k = p ? s.secrets.find((h)=>h.service === p.service)?.api_key : "";
            if (!p || p.service === "manual" || !p.model || !k) {
                o("Making flashcards is not set up yet. Please tell the research team.");
            }
            const u = await import("../admin/ai.jsx").then((h)=>h.h);
            const { STUDENT_POINTS_PROMPT, studentCardsPrompt } = await (async ()=>{
                const { STUDENT_POINTS_PROMPT, studentCardsPrompt } = await import("../lib/studentPrompts.jsx");
                return {
                    STUDENT_POINTS_PROMPT,
                    studentCardsPrompt
                };
            })();
            const A = Math.max(1, Math.min(30, Number(g(s, "student_cards_n")) || 10));
            const R = e.fileName.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
            const l = e.pdf ? "(the attached PDF)" : e.text ?? "";
            const v = e.pdf ? u.PDF_SOURCE_RULE : u.SOURCE_RULE;
            const b = a.points ?? [];
            try {
                let h;
                if (step === "points") {
                    h = {
                        points: u.parsePoints(await u.askModel(p, k, STUDENT_POINTS_PROMPT.replace("{max}", String(A)).replace("{notes}", ()=>l), e.pdf, 4000)).slice(0, A)
                    };
                } else if (step === "check") {
                    const _ = a.cards;
                    h = {
                        coverage: u.parseCoverage(await u.askModel(p, k, u.coveragePrompt(b, _), undefined, 4000), b.length, _.length)
                    };
                } else {
                    const _ = u.parseCards(await u.askModel(p, k, studentCardsPrompt(R, b, l, v, step === "fill"), e.pdf, 8000));
                    h = {
                        cards: step === "fill" ? _.slice(0, b.length) : _
                    };
                }
                await d(true, (h.cards ?? h.points ?? h.coverage).length);
                return h;
            } catch (error) {
                await d(false, 0, error instanceof Error ? error.message : String(error));
                throw new Error(`The AI could not answer right now (${error instanceof Error ? error.message : error}).`);
            }
        },
        async myDecks (t) {
            return E(t).map((e)=>({
                    id: e.id,
                    file_name: e.file_name,
                    kind: e.kind,
                    created_at: e.created_at,
                    count: e.cards.length
                }));
        },
        async myDeck (t, e) {
            return E(t).find((n)=>n.id === e) ?? null;
        },
        async deleteDeck (t, e) {
            O(t, E(t).filter((n)=>n.id !== e));
        },
        async rateMyCard (t, deckId, index, rating) {
            // Demo mode: the same checks as the rate_my_card database function.
            const pid = t.trim().toUpperCase();
            const deck = E(pid).find((d)=>d.id === deckId);
            const card = deck?.cards[index];
            if (!card) {
                throw new Error("This set was not found.");
            }
            const db = await f();
            const clamp = (v)=>typeof v === "number" ? Math.max(0, Math.min(5, Math.round(v))) : null;
            const row = {
                participant_id: pid,
                deck_id: deckId,
                card_index: index,
                file_name: deck.file_name,
                front: card.front,
                back: card.back,
                ...Object.fromEntries(["correctness", "faithfulness", "source_match", "one_idea", "clarity", "worth_learning", "overall_quality"].map((k)=>[
                        k,
                        clamp(rating[k])
                    ])),
                comment: String(rating.comment ?? "").slice(0, 2000),
                seconds: typeof rating.seconds === "number" ? Math.max(0, Math.min(86400, Math.round(rating.seconds))) : null,
                rated_at: new Date().toISOString()
            };
            db.student_card_ratings = db.student_card_ratings.filter((x)=>!(x.participant_id === pid && x.deck_id === deckId && x.card_index === index));
            db.student_card_ratings.push(row);
            await y(db, "student_card_ratings");
        },
        async myCardRatings (t, deckId) {
            const pid = t.trim().toUpperCase();
            return (await f()).student_card_ratings.filter((x)=>x.participant_id === pid && x.deck_id === deckId);
        },
        async getNotes (t) {
            const e = await f();
            if (!c(e) || !e.cards.some((a)=>a.set_id === t)) {
                return "";
            }
            return e.sets.find((a)=>a.id === t)?.notes ?? "";
        },
        async saveRatings (t, e) {
            const n = t.trim().toUpperCase();
            if (!H_1.test(n)) {
                throw new Error("Invalid participant ID");
            }
            const a = await f();
            if (!c(a)) {
                throw new Error("The study is closed");
            }
            let s = 0;
            for (const o of e){
                if (!a.cards.some((m)=>m.id === o.card_id)) {
                    continue;
                }
                if (q.some((m)=>o[m] !== null && (o[m] < 0 || o[m] > 5))) {
                    throw new Error("Scores go from 0 to 5");
                }
                const i = {
                    ...o,
                    participant_id: n,
                    comment: (o.comment ?? "").slice(0, 4000),
                    received_at: new Date().toISOString()
                };
                const r = a.ratings.findIndex((m)=>m.participant_id === n && m.card_id === o.card_id);
                if (r >= 0) {
                    a.ratings[r] = i;
                } else {
                    a.ratings.push(i);
                }
                s++;
            }
            await y(a, "ratings");
            return s;
        },
        async getReview (t, e) {
            const n = t.trim().toUpperCase();
            const a = await f();
            const s = B(a, n, e);
            const o = a.key_points.filter((d)=>d.set_id === e).sort((d, p)=>d.position - p.position);
            const i = a.point_reviews.filter((d)=>d.participant_id === n && d.set_id === e);
            const r = a.set_reviews.find((d)=>d.participant_id === n && d.set_id === e);
            const m = (coverage)=>Object.fromEntries(s.filter((p)=>coverage[p.key]).map((p)=>[
                        p.label,
                        coverage[p.key]
                    ]));
            return {
                points: o.map((d)=>({
                        id: d.id,
                        text: d.text
                    })),
                groups: s.map((d)=>({
                        label: d.label,
                        cards: d.cards.map((p)=>({
                                id: p.id,
                                front: p.front,
                                back: p.back
                            }))
                    })),
                saved: r || i.length ? {
                    points: i.map((d)=>({
                            point_id: d.point_id,
                            importance: d.importance,
                            coverage: m(d.coverage)
                        })),
                    missing: r?.missing ?? "",
                    seconds: r?.seconds ?? undefined
                } : null
            };
        },
        async saveReview (t, e, n) {
            const a = t.trim().toUpperCase();
            if (!H_1.test(a)) {
                throw new Error("Invalid participant ID");
            }
            const s = await f();
            const o = new Map(B(s, a, e).map((d)=>[
                    d.label,
                    d.key
                ]));
            const updated_at = new Date().toISOString();
            for (const d of n.points){
                if (!s.key_points.some((w)=>w.id === d.point_id && w.set_id === e)) {
                    continue;
                }
                const coverage = Object.fromEntries(Object.entries(d.coverage).filter(([w, $])=>o.has(w) && [
                        "yes",
                        "partly",
                        "no"
                    ].includes($)).map(([w, $])=>[
                        o.get(w),
                        $
                    ]));
                const k = {
                    participant_id: a,
                    point_id: d.point_id,
                    set_id: e,
                    importance: d.importance,
                    coverage,
                    updated_at
                };
                const u = s.point_reviews.findIndex((w)=>w.participant_id === a && w.point_id === d.point_id);
                if (u >= 0) {
                    s.point_reviews[u] = k;
                } else {
                    s.point_reviews.push(k);
                }
            }
            const r = {
                participant_id: a,
                set_id: e,
                missing: n.missing.slice(0, 4000),
                seconds: n.seconds ?? null,
                updated_at
            };
            const m = s.set_reviews.findIndex((d)=>d.participant_id === a && d.set_id === e);
            if (m >= 0) {
                s.set_reviews[m] = r;
            } else {
                s.set_reviews.push(r);
            }
            await y(s, "point_reviews", "set_reviews");
        },
        async setContact (t, e) {
            const n = t.trim().toUpperCase();
            if (!H_1.test(n)) {
                throw new Error("Invalid participant ID");
            }
            const email = e.trim();
            if (email && !ne.test(email)) {
                throw new Error("That does not look like an email address.");
            }
            const s = await f();
            const o = s.participants.findIndex((i)=>i.participant_id === n);
            if (o >= 0) {
                s.participants[o] = {
                    ...s.participants[o],
                    email,
                    updated_at: new Date().toISOString()
                };
            } else {
                s.participants.push({
                    participant_id: n,
                    email,
                    token: crypto.randomUUID(),
                    created_at: new Date().toISOString()
                });
            }
            await y(s, "participants");
        },
        async myContact (t) {
            const e = t.trim().toUpperCase();
            return (await f()).participants.find((a)=>a.participant_id === e)?.email ?? "";
        },
        async dueFollowups (t) {
            const e = t.trim().toUpperCase();
            const n = await f();
            return ae(n, e);
        },
        async saveFollowup (t, e, answers) {
            const a = t.trim().toUpperCase();
            const s = await f();
            if (!s.ratings.some((r)=>r.participant_id === a && s.cards.some((m)=>m.id === r.card_id && m.set_id === e))) {
                throw new Error("No ratings for this set.");
            }
            const o = {
                participant_id: a,
                set_id: e,
                answers,
                created_at: new Date().toISOString()
            };
            const i = s.followups.findIndex((r)=>r.participant_id === a && r.set_id === e);
            if (i >= 0) {
                s.followups[i] = o;
            } else {
                s.followups.push(o);
            }
            await y(s, "followups");
        },
        async followupParticipant (t) {
            return (await f()).participants.find((n)=>n.token === t)?.participant_id ?? null;
        },
        async myRatings (t) {
            const e = t.trim().toUpperCase();
            return (await f()).ratings.filter((n)=>n.participant_id === e);
        },
        async signedInEmail () {
            return sessionStorage.getItem(S);
        },
        async signIn (t, e) {
            const n = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${t.trim().toLowerCase()}:${e}`));
            if (Array.from(new Uint8Array(n), (s)=>s.toString(16).padStart(2, "0")).join("") !== G) {
                throw new Error("Wrong username or password.");
            }
            sessionStorage.setItem(S, G_1(t));
        },
        async signOut () {
            sessionStorage.removeItem(S);
        },
        async isAdmin () {
            return !!sessionStorage.getItem(S);
        },
        async list (t) {
            return (await f())[t].map((e)=>({
                    ...e
                }));
        },
        async insert (t, e) {
            const n = await f();
            if (t === "cards") {
                const s = A(new Set(n.cards.map((o)=>o.id)), e.filter((o)=>!o.id).length);
                e = e.map((o)=>{
                    if (o.id) {
                        return o;
                    }
                    return {
                        ...o,
                        id: s.shift()
                    };
                });
            }
            const a = e.map((s)=>M(n, t, s));
            for (const s of a){
                const o = Object.fromEntries(F[t].map((i)=>[
                        i,
                        s[i]
                    ]));
                if (n[t].some((i)=>x(i, o))) {
                    throw new Error(`${t}: ${Object.values(o).join(", ")} already exists`);
                }
                n[t].push(s);
            }
            await y(n, t);
            return a;
        },
        async update (t, e, n) {
            const a = await f();
            const s = a[t];
            const o = e.id;
            const i = n.id;
            for (const r of s){
                if (x(r, e)) {
                    Object.assign(r, n);
                }
            }
            if (t === "sets" && typeof i === "string" && i !== o) {
                a.cards.forEach((r)=>r.set_id === o && (r.set_id = i));
            }
            await y(a, t, "cards");
        },
        async upsert (t, e) {
            const n = await f();
            for (const a of e){
                const s = M(n, t, a);
                const o = Object.fromEntries(F[t].map((m)=>[
                        m,
                        s[m]
                    ]));
                const i = n[t];
                const r = i.findIndex((m)=>x(m, o));
                if (r >= 0) {
                    Object.assign(i[r], a);
                } else {
                    i.push(s);
                }
            }
            await y(n, t);
        },
        async remove (t, e) {
            const n = await f();
            const a = n[t].filter((o)=>x(o, e));
            n[t] = n[t].filter((o)=>!x(o, e));
            if (t === "sets") {
                const o = new Set(a.map((i)=>i.id));
                n.cards = n.cards.filter((i)=>!o.has(i.set_id));
            }
            const s = new Set(n.cards.map((o)=>o.id));
            n.ratings = n.ratings.filter((o)=>s.has(o.card_id));
            await y(n, t, "cards", "ratings");
        },
        async clear (t) {
            const e = await f();
            e[t] = [];
            if (t === "sets") {
                e.cards = [];
            }
            if (t === "sets" || t === "cards") {
                e.ratings = [];
            }
            await y(e, t, "cards", "ratings");
        },
        async fetchUrl (t) {
            let e;
            try {
                e = await fetch(t, {
                    redirect: "follow"
                });
            } catch  {
                throw new Error("This site blocks direct downloads from the browser. Once Supabase is connected, the fetch-url function can get it. You can paste the notes yourself instead.");
            }
            if (!e.ok) {
                throw new Error(`HTTP ${e.status} for ${t}`);
            }
            return {
                contentType: e.headers.get("content-type") ?? "",
                finalUrl: e.url || t,
                bytes: new Uint8Array(await e.arrayBuffer())
            };
        }
    };
}
export async function resetDemo() {
    D = null;
    await new Promise((resolve)=>{
        const t = indexedDB.deleteDatabase(L);
        t.onsuccess = t.onerror = t.onblocked = ()=>resolve();
    });
}
