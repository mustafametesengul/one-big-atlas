# Courses

Each course has at most 12 chapters, and each chapter takes about 8 hours, including practice. The first chapter takes only about 2 hours: it explains why the course is useful, gives some of its history and says what students will be able to do after finishing it. A course that grows too long is split into courses named by topic.

Each course name in the table below links to its description and chapter list.

An arrow points from a prerequisite to the course that requires it.

```mermaid
---
config:
  htmlLabels: false
  flowchart:
    useMaxWidth: false
---
flowchart TD
    programming["Programming"]
    arithmetic["Arithmetic"]
    rational["Rational numbers"]
    block_coding["Block coding"]
    shapes["Shapes"]
    data_literacy["Data literacy"]
    algebra["Algebra"]
    polynomials["Polynomials"]
    functions["Functions"]
    exponentials["Exponential<br/>functions"]
    geometry["Geometry"]
    trigonometry["Trigonometry"]
    analytic["Analytic geometry"]
    number_theory["Number theory"]
    discrete["Discrete mathematics"]
    differential_calculus["Differential<br/>calculus"]
    integral_calculus["Integral calculus"]
    applications["Applications of<br/>integration"]
    series["Infinite series"]
    linear["Linear algebra"]
    fourier["Fourier analysis"]
    information["Information theory"]
    quantum["Quantum computing"]
    engineering["Software engineering"]
    web["Web development"]
    sql["SQL"]
    web_services["Web services"]
    interaction["Human-computer<br/>interaction"]
    probability["Probability"]
    continuous["Continuous<br/>probability"]
    statistics["Statistics"]
    modeling["Statistical modeling"]
    multivariable["Multivariable<br/>calculus"]
    vector_calculus["Vector calculus"]
    differential["Differential<br/>equations"]
    dynamical["Dynamical systems"]
    numerical["Numerical methods"]
    partial["Partial differential<br/>equations"]
    optimization["Optimization"]
    data_structures["Data structures"]
    languages["Programming<br/>languages"]
    algorithms["Algorithms"]
    graph_algorithms["Graph algorithms"]
    theory["Theory of<br/>computation"]
    compilers["Compilers"]
    digital_logic["Digital logic"]
    architecture["Computer<br/>architecture"]
    systems_programming["Systems programming"]
    os["Operating systems"]
    parallel["Parallel computing"]
    networks["Computer networks"]
    database["Database systems"]
    distributed["Distributed systems"]
    blockchain["Blockchain"]
    cryptography["Cryptography"]
    security["Cybersecurity"]
    software_security["Software security"]
    graphics["Computer graphics"]
    rendering["Rendering"]
    animation["Computer animation"]
    mechanics["Classical<br/>mechanics"]
    analytical["Analytical<br/>mechanics"]
    electromagnetism["Electromagnetism"]
    waves["Waves"]
    optics["Optics"]
    signal_processing["Signal processing"]
    audio["Audio processing"]
    image_processing["Image processing"]
    simulation["Physics-based<br/>simulation"]
    fluid["Fluid simulation"]
    machine_learning["Machine learning"]
    deep_learning["Deep learning"]
    reinforcement["Reinforcement<br/>learning"]
    vision["Computer vision"]
    language["Natural language<br/>processing"]
    speech["Speech processing"]
    generative["Generative AI"]

    programming --> data_structures
    programming --> networks
    programming --> modeling
    programming --> engineering
    programming --> web
    programming --> interaction
    data_literacy --> interaction
    programming --> architecture
    programming --> cryptography
    programming --> graphics
    programming --> simulation

    arithmetic --> rational
    arithmetic --> block_coding
    rational --> algebra
    rational --> shapes
    rational --> data_literacy
    algebra --> digital_logic
    digital_logic --> architecture
    algebra --> programming
    algebra --> polynomials
    algebra --> geometry
    shapes --> geometry
    polynomials --> functions
    polynomials --> number_theory
    functions --> exponentials
    geometry --> trigonometry
    functions --> trigonometry
    exponentials --> probability
    probability --> discrete
    trigonometry --> analytic
    analytic --> differential_calculus
    exponentials --> differential_calculus
    differential_calculus --> integral_calculus
    integral_calculus --> applications
    integral_calculus --> series
    analytic --> linear

    data_structures --> algorithms
    discrete --> algorithms
    algorithms --> theory
    theory --> compilers
    architecture --> compilers
    number_theory --> cryptography

    data_structures --> os
    algorithms --> machine_learning
    architecture --> os
    os --> systems_programming
    networks --> systems_programming
    os --> database
    os --> parallel
    algorithms --> parallel
    database --> distributed
    networks --> distributed
    distributed --> blockchain
    cryptography --> blockchain

    cryptography --> security
    networks --> security
    os --> security

    linear --> graphics
    graphics --> animation
    linear --> multivariable
    multivariable --> dynamical
    linear --> fourier
    series --> fourier
    discrete --> information
    number_theory --> information
    programming --> information
    linear --> quantum
    probability --> quantum
    number_theory --> quantum
    programming --> quantum
    multivariable --> continuous
    probability --> continuous
    multivariable --> vector_calculus
    continuous --> statistics
    data_literacy --> statistics
    statistics --> modeling
    statistics --> machine_learning
    integral_calculus --> multivariable
    integral_calculus --> differential
    differential --> dynamical
    dynamical --> simulation
    differential --> numerical
    series --> numerical
    linear --> numerical
    programming --> numerical
    multivariable --> optimization
    programming --> optimization
    analytic --> mechanics
    mechanics --> simulation
    mechanics --> electromagnetism
    mechanics --> analytical
    differential --> analytical
    multivariable --> analytical
    vector_calculus --> electromagnetism
    mechanics --> waves
    differential --> waves
    multivariable --> waves
    electromagnetism --> optics
    waves --> optics
    fourier --> signal_processing
    programming --> signal_processing
    signal_processing --> audio
    signal_processing --> image_processing

    machine_learning --> deep_learning
    deep_learning --> vision
    image_processing --> vision
    deep_learning --> language
    deep_learning --> generative

    partial --> fluid
    simulation --> fluid
    algorithms --> graph_algorithms
    fourier --> partial
    numerical --> partial
    vector_calculus --> partial
    data_structures --> languages
    deep_learning --> reinforcement
    graphics --> rendering
    continuous --> rendering
    security --> software_security
    systems_programming --> software_security
    web_services --> software_security
    audio --> speech
    language --> speech
    programming --> sql
    sql --> web_services
    web --> web_services
    languages --> compilers
    sql --> database
```

## Direct prerequisites

A prerequisite is omitted from both the diagram and the table if another prerequisite already requires it, directly or through a chain. For example, Machine learning still requires Programming through Algorithms.

| Course | Direct prerequisites |
| --- | --- |
| [Algebra](./courses/algebra.md) | Rational numbers |
| [Algorithms](./courses/algorithms.md) | Data structures, Discrete mathematics |
| [Analytic geometry](./courses/analytic-geometry.md) | Trigonometry |
| [Analytical mechanics](./courses/analytical-mechanics.md) | Classical mechanics, Differential equations, Multivariable calculus |
| [Applications of integration](./courses/applications-of-integration.md) | Integral calculus |
| [Arithmetic](./courses/arithmetic.md) | None |
| [Audio processing](./courses/audio-processing.md) | Signal processing |
| [Block coding](./courses/block-coding.md) | Arithmetic |
| [Blockchain](./courses/blockchain.md) | Cryptography, Distributed systems |
| [Classical mechanics](./courses/classical-mechanics.md) | Analytic geometry |
| [Compilers](./courses/compilers.md) | Computer architecture, Programming languages, Theory of computation |
| [Computer animation](./courses/computer-animation.md) | Computer graphics |
| [Computer architecture](./courses/computer-architecture.md) | Digital logic, Programming |
| [Computer graphics](./courses/computer-graphics.md) | Linear algebra, Programming |
| [Computer networks](./courses/computer-networks.md) | Programming |
| [Computer vision](./courses/computer-vision.md) | Deep learning, Image processing |
| [Continuous probability](./courses/continuous-probability.md) | Multivariable calculus, Probability |
| [Cryptography](./courses/cryptography.md) | Number theory, Programming |
| [Cybersecurity](./courses/cybersecurity.md) | Computer networks, Cryptography, Operating systems |
| [Data literacy](./courses/data-literacy.md) | Rational numbers |
| [Data structures](./courses/data-structures.md) | Programming |
| [Database systems](./courses/database-systems.md) | Operating systems, SQL |
| [Deep learning](./courses/deep-learning.md) | Machine learning |
| [Differential calculus](./courses/differential-calculus.md) | Analytic geometry, Exponential functions |
| [Differential equations](./courses/differential-equations.md) | Integral calculus |
| [Digital logic](./courses/digital-logic.md) | Algebra |
| [Discrete mathematics](./courses/discrete-mathematics.md) | Probability |
| [Distributed systems](./courses/distributed-systems.md) | Computer networks, Database systems |
| [Dynamical systems](./courses/dynamical-systems.md) | Differential equations, Multivariable calculus |
| [Electromagnetism](./courses/electromagnetism.md) | Classical mechanics, Vector calculus |
| [Exponential functions](./courses/exponential-functions.md) | Functions |
| [Fluid simulation](./courses/fluid-simulation.md) | Partial differential equations, Physics-based simulation |
| [Fourier analysis](./courses/fourier-analysis.md) | Infinite series, Linear algebra |
| [Functions](./courses/functions.md) | Polynomials |
| [Generative AI](./courses/generative-ai.md) | Deep learning |
| [Geometry](./courses/geometry.md) | Algebra, Shapes |
| [Graph algorithms](./courses/graph-algorithms.md) | Algorithms |
| [Human-computer interaction](./courses/human-computer-interaction.md) | Data literacy, Programming |
| [Image processing](./courses/image-processing.md) | Signal processing |
| [Infinite series](./courses/infinite-series.md) | Integral calculus |
| [Information theory](./courses/information-theory.md) | Discrete mathematics, Number theory, Programming |
| [Integral calculus](./courses/integral-calculus.md) | Differential calculus |
| [Linear algebra](./courses/linear-algebra.md) | Analytic geometry |
| [Machine learning](./courses/machine-learning.md) | Algorithms, Statistics |
| [Multivariable calculus](./courses/multivariable-calculus.md) | Integral calculus, Linear algebra |
| [Natural language processing](./courses/natural-language-processing.md) | Deep learning |
| [Number theory](./courses/number-theory.md) | Polynomials |
| [Numerical methods](./courses/numerical-methods.md) | Differential equations, Infinite series, Linear algebra, Programming |
| [Operating systems](./courses/operating-systems.md) | Computer architecture, Data structures |
| [Optics](./courses/optics.md) | Electromagnetism, Waves |
| [Optimization](./courses/optimization.md) | Multivariable calculus, Programming |
| [Parallel computing](./courses/parallel-computing.md) | Algorithms, Operating systems |
| [Partial differential equations](./courses/partial-differential-equations.md) | Fourier analysis, Numerical methods, Vector calculus |
| [Physics-based simulation](./courses/physics-based-simulation.md) | Classical mechanics, Dynamical systems, Programming |
| [Polynomials](./courses/polynomials.md) | Algebra |
| [Probability](./courses/probability.md) | Exponential functions |
| [Programming](./courses/programming.md) | Algebra |
| [Programming languages](./courses/programming-languages.md) | Data structures |
| [Quantum computing](./courses/quantum-computing.md) | Linear algebra, Number theory, Probability, Programming |
| [Rational numbers](./courses/rational-numbers.md) | Arithmetic |
| [Reinforcement learning](./courses/reinforcement-learning.md) | Deep learning |
| [Rendering](./courses/rendering.md) | Computer graphics, Continuous probability |
| [Shapes](./courses/shapes.md) | Rational numbers |
| [Signal processing](./courses/signal-processing.md) | Fourier analysis, Programming |
| [Software engineering](./courses/software-engineering.md) | Programming |
| [Software security](./courses/software-security.md) | Cybersecurity, Systems programming, Web services |
| [Speech processing](./courses/speech-processing.md) | Audio processing, Natural language processing |
| [SQL](./courses/sql.md) | Programming |
| [Statistical modeling](./courses/statistical-modeling.md) | Programming, Statistics |
| [Statistics](./courses/statistics.md) | Continuous probability, Data literacy |
| [Systems programming](./courses/systems-programming.md) | Computer networks, Operating systems |
| [Theory of computation](./courses/theory-of-computation.md) | Algorithms |
| [Trigonometry](./courses/trigonometry.md) | Functions, Geometry |
| [Vector calculus](./courses/vector-calculus.md) | Multivariable calculus |
| [Waves](./courses/waves.md) | Classical mechanics, Differential equations, Multivariable calculus |
| [Web development](./courses/web-development.md) | Programming |
| [Web services](./courses/web-services.md) | SQL, Web development |

The learning map on the homepage uses the same prerequisites, kept in `shared/courses.js`. Change both files together.
