import type { Lesson } from './types'

export const prelimLessons: Lesson[] = [
  {
    id: "lesson1",
    number: 1,
    title: "Introduction to Probability & Basic Concepts",
    sections: [
      {
        id: "outcomes",
        title: "Learning Outcomes",
        type: "bullets",
        bullets: [
          "Define and differentiate fundamental probability terminology",
          "Apply the basic axioms and rules of probability",
          "Construct and interpret appropriate probability models"
        ]
      },
      {
        id: "resources",
        title: "Resources Needed",
        type: "bullets",
        bullets: [
          "Calculator or Computing Devices",
          "Whiteboard or Presentation Tools",
          "Pen and Paper",
          "Examples and Problems"
        ]
      },
      {
        id: "discussion-understanding",
        title: "Understanding Probability",
        type: "text",
        paragraphs: [
          "Probability is a branch of mathematics that deals with uncertainty and the likelihood of events occurring. It provides a mathematical framework for quantifying the chance that something will happen. In real life, we encounter probability every day, from weather forecasts to medical diagnoses to financial decisions.",
          "The probability of an event is expressed as a number between 0 and 1, where 0 means the event is impossible and 1 means the event is certain to occur. Probabilities can also be expressed as percentages (0% to 100%) or as fractions.",
          "Several foundational concepts form the basis of probability theory: Experiment \u2014 a process or action that produces an outcome; Sample Space \u2014 the set of all possible outcomes of an experiment; Event \u2014 a subset of the sample space, one or more outcomes of an experiment; Outcome \u2014 a single result of an experiment."
        ]
      },
      {
        id: "discussion-types",
        title: "Types of Probability",
        type: "text",
        paragraphs: [
          "There are three main approaches to calculating probability. Classical Probability is based on the assumption of equally likely outcomes.",
          "$P(A) = \\frac{\\text{Number of favorable outcomes}}{\\text{Total number of possible outcomes}}$",
          "Empirical Probability is based on observed data or experiments, calculated by dividing the number of times an event occurred by the total number of trials. Subjective Probability is based on personal judgment or belief about the likelihood of an event."
        ]
      },
      {
        id: "examples-1",
        title: "Examples",
        type: "text",
        paragraphs: [
          "Example 1: Rolling a Fair Die",
          "Sample Space: $S = \\{1, 2, 3, 4, 5, 6\\}$. Event $A$ (even number): $A = \\{2, 4, 6\\}$.",
          "$P(\\text{even}) = \\frac{3}{6} = \\frac{1}{2} = 0.5 = 50\\%$",
          "Example 2: Drawing from a Deck of Cards",
          "$P(\\text{red}) = \\frac{26}{52} = \\frac{1}{2} = 0.5 = 50\\%$"
        ]
      },
      {
        id: "discussion-measuring",
        title: "Measuring Uncertainty",
        type: "text",
        paragraphs: [
          "Probability is the mathematical language we use to quantify uncertainty. In a world where few things are truly guaranteed, probability allows us to assign a numerical value to the likelihood of an event occurring, helping us transition from guessing to making informed, data-driven decisions.",
          "At its most basic level, probability is a ratio. For any experiment where outcomes are equally likely:",
          "$$P(A) = \\frac{\\text{Number of favorable outcomes}}{\\text{Total number of possible outcomes}}$$",
          "The result always falls within 0 to 1 where 0 means impossible, 0.5 means equally likely, and 1 means certain."
        ]
      },
      {
        id: "discussion-foundational",
        title: "Foundational Concepts",
        type: "text",
        paragraphs: [
          "To understand probability, we must define the environment in which these events occur. An experiment is any process that produces a result or observation, such as flipping a coin, rolling a die, or drawing a card. The Sample Space (S) is the set of all possible outcomes of an experiment. For a standard six-sided die, the sample space is $\\{1, 2, 3, 4, 5, 6\\}$.",
          "An Event (A) is a specific subset of the sample space. Mutually Exclusive Events cannot occur at the same time. Independent Events: the outcome of one does not affect the outcome of the other."
        ]
      },
      {
        id: "discussion-keyterms",
        title: "Key Terms",
        type: "keyterms",
        terms: [
          { term: "Sample Space (S)", def: "The set of all possible outcomes that can result from a probability experiment, typically denoted by S." },
          { term: "Event", def: "A subset of the sample space consisting of one or more outcomes. Usually denoted by capital letters." },
          { term: "Outcome", def: "A single result or observation in an experiment. The building block of a sample space." },
          { term: "Mutually Exclusive Events", def: "Two or more events that cannot occur at the same time." },
          { term: "Independent Events", def: "Events where the occurrence of one does not affect the probability of another." },
          { term: "Dependent Events", def: "Events where the occurrence of one affects the probability of another." },
          { term: "Conditional Probability", def: "The probability of an event given another has occurred, denoted as $P(A|B)$." },
          { term: "Complement of an Event", def: "All outcomes NOT in the event. Denoted $A'$ or $A^c$. $P(A) + P(A') = 1$." },
          { term: "Union $(A \\cup B)$", def: "The set of all outcomes in A or B or both." },
          { term: "Intersection $(A \\cap B)$", def: "The set of outcomes in both A and B." }
        ]
      },
      {
        id: "discussion-lln",
        title: "Law of Large Numbers",
        type: "text",
        paragraphs: [
          "The Law of Large Numbers (LLN) states that as the number of trials increases, the experimental probability approaches the theoretical probability. The more times you repeat an experiment, the closer your results get to what probability predicts.",
          "Example: Flip a fair coin 10 times, you might get 7 heads (70%). Flip it 1,000 times, heads will be very close to 50%. With 10,000 flips, even closer. This convergence is a statistical certainty from large numbers.",
          "Casinos rely on the LLN. Individual gamblers may win on any night, but the casino edge (e.g., 2.7% on roulette) is realized after thousands of bets. Insurance companies also rely on LLN: they can't predict individual claims but accurately predict total claims across millions of policyholders."
        ]
      },
      {
        id: "discussion-venn",
        title: "Venn Diagrams",
        type: "text",
        paragraphs: [
          "A Venn diagram uses overlapping circles to represent relationships between sets. The overlapping region is the intersection $A \\cap B$. The total covered area is the union $A \\cup B$. The area outside a circle is the complement $A'$.",
          "Venn diagrams explain the Addition Rule: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$. The overlap is counted twice when adding $P(A)$ and $P(B)$, so we subtract it once.",
          "Example: In a class of 30 students, 18 play basketball, 15 play volleyball, 8 play both. Basketball only = 10, volleyball only = 7, both = 8, neither = 5. $P(B \\cup V) = 25/30$, $P(B \\cap V) = 8/30$."
        ]
      },
      {
        id: "discussion-trees",
        title: "Probability Tree Diagrams",
        type: "text",
        paragraphs: [
          "A tree diagram visualizes multi-stage probability problems. Each branch represents an outcome with its probability. The probability of a path is the product of branch probabilities (Multiplication Rule).",
          "Example: Draw two cards without replacement. First: $P(\\text{Heart}) = 13/52$. Second depends on first. Tree diagrams handle conditional probability naturally.",
          "Example: Toss a coin 3 times. The tree has 8 paths: HHH, HHT, HTH, HTT, THH, THT, TTH, TTT. Each has probability $1/8$. $P(\\text{exactly 2 heads}) = 3/8$."
        ]
      },
      {
        id: "why-matters",
        title: "Why Does This Matter?",
        type: "text",
        paragraphs: [
          "Understanding these concepts is the gateway to Statistics and Data Science. Whether calculating financial risk, determining medical treatment efficacy, or training AI models, you are using these fundamental principles. Mastering sample space and events lets you parse noise from signal."
        ]
      },
      {
        id: "summary",
        title: "Summary",
        type: "text",
        paragraphs: [
          "Probability measures likelihood from 0 (impossible) to 1 (certain). Sample space is the set of all possible outcomes. Classical probability = favorable / total. Events can be independent, dependent, mutually exclusive, or complements.",
          "Three approaches: classical (theoretical), empirical (experimental), subjective (personal judgment). The LLN says empirical probability converges to theoretical with enough trials.",
          "Venn diagrams and tree diagrams visualize probability relationships and rules."
        ]
      },
      {
        id: "keyterms-final",
        title: "Key Terms",
        type: "bullets",
        bullets: ["Sample Space", "Event", "Outcome", "Mutually Exclusive Events", "Independent Events", "Dependent Events"]
      },
      {
        id: "practice",
        title: "Practice Problems",
        type: "bullets",
        bullets: [
          "1. A fair six-sided die is rolled twice. What is the probability the sum is 7? (Hint: 36 possible outcomes.)",
          "2. In 50 people, 30 like coffee, 20 like tea, 10 like both. Use a Venn diagram to find P(likes coffee or tea) and P(likes neither).",
          "3. A bag has 4 red and 6 blue marbles. Draw two without replacement. Use a tree diagram to find P(both same color).",
          "4. Flip a coin 4 times. What is P(at least 3 heads)?"
        ]
      },
      {
        id: "quiz",
        title: "Quiz",
        type: "quiz",
        quiz: [
          { statement: "The probability of an event must be expressed as a decimal between 0 and 1.", answer: false },
          { statement: "The sum of probabilities of all outcomes in a sample space equals 1.", answer: true },
          { statement: "If event A is impossible, then P(A) = 0.", answer: true },
          { statement: "Mutually exclusive events cannot occur together in a single trial.", answer: true },
          { statement: "P(A) = number of outcomes in A divided by total outcomes in sample space.", answer: true },
          { statement: "If events are independent, $P(A \\cap B) = P(A) \\times P(B)$.", answer: true },
          { statement: "Conditional probability requires knowledge of a previous event.", answer: true },
          { statement: "The complement of A includes all outcomes not in A.", answer: true },
          { statement: "Empirical probability is based on theoretical calculations, not experimental data.", answer: false },
          { statement: "The union of A and B includes outcomes in A, B, or both.", answer: true }
        ]
      },
    ]
  },
  {
    id: "lesson2",
    number: 2,
    title: "Counting Principles and Combinatorics",
    sections: [
      {
        id: "outcomes",
        title: "Learning Outcomes",
        type: "bullets",
        bullets: [
          "Apply the fundamental counting principle to determine the number of possible outcomes",
          "Differentiate between permutations and combinations to solve arrangement problems"
        ]
      },
      {
        id: "resources",
        title: "Resources Needed",
        type: "bullets",
        bullets: [
          "Calculator or Computing Devices",
          "Whiteboard or Presentation Tools",
          "Pen and Paper",
          "Examples and Problems"
        ]
      },
      {
        id: "discussion-intro",
        title: "Introduction to Combinatorics",
        type: "text",
        paragraphs: [
          "Combinatorics is the branch of mathematics concerned with counting, arranging, and selecting objects. It answers questions like 'How many ways can we arrange these items?' or 'How many subsets can we select?' These appear everywhere from probability to computer science to genetics.",
          "The foundation of combinatorics rests on the Fundamental Counting Principle, which provides a systematic way to count outcomes in multi-stage experiments."
        ]
      },
      {
        id: "discussion-fcp",
        title: "The Fundamental Counting Principle",
        type: "text",
        paragraphs: [
          "The Fundamental Counting Principle (Multiplication Principle) states: If one event can occur in m ways and a second independent event in n ways, then both events can occur in m \u00d7 n ways.",
          "This extends to any number of sequential events. Three events in m, n, and p ways = m \u00d7 n \u00d7 p total outcomes. Use multiplication for sequences, addition for mutually exclusive cases."
        ]
      },
      {
        id: "discussion-factorials",
        title: "Factorials",
        type: "text",
        paragraphs: [
          "The factorial of n, denoted n!, is the product of all positive integers from 1 to n: $n! = n \\times (n-1) \\times (n-2) \\times \\cdots \\times 2 \\times 1$",
          "Special cases: $0! = 1$, $1! = 1$, $5! = 120$, $10! = 3,628,800$."
        ]
      },
      {
        id: "discussion-permutations",
        title: "Permutations",
        type: "text",
        paragraphs: [
          "A permutation is an arrangement of objects in a specific order. The number of permutations of n distinct objects taken r at a time is:",
          "$$P(n,r) = \\frac{n!}{(n-r)!}$$",
          "When $r = n$, $P(n,n) = n!$. Use permutations when order matters, items are distinct, and selection is without replacement."
        ]
      },
      {
        id: "discussion-combinations",
        title: "Combinations",
        type: "text",
        paragraphs: [
          "A combination is a selection where order does not matter. The number of combinations of n objects taken r at a time is:",
          "$$C(n,r) = \\frac{n!}{r!(n-r)!}$$",
          "Properties: $C(n,0) = 1$, $C(n,n) = 1$, $C(n,r) = C(n,n-r)$, $C(n,r) \\leq P(n,r)$. Use when order does not matter."
        ]
      },
      {
        id: "discussion-circular",
        title: "Circular Permutations",
        type: "text",
        paragraphs: [
          "When arranging objects in a circle, rotations are considered identical. Unlike linear arrangements ($n!$), circular removes $n$ rotational equivalents:",
          "$$(n-1)!$$",
          "Example: 5 people around a table. Linear: $5! = 120$. Circular: $(5-1)! = 4! = 24$. Mirror images identical: $(n-1)!/2$."
        ]
      },
      {
        id: "discussion-perm-repetition",
        title: "Permutations with Repetition",
        type: "text",
        paragraphs: [
          "When objects are identical, distinct permutations are reduced. For n objects with $n_1, n_2, ..., n_k$ identical:",
          "$$\\frac{n!}{n_1! \\cdot n_2! \\cdot \\ldots \\cdot n_k!}$$",
          "Example: BOOK has 4 letters, O repeats twice. $$\\frac{4!}{2!} = \\frac{24}{2} = 12$$ distinct arrangements.",
          "Example: MISSISSIPPI has M(1), I(4), S(4), P(2). $$\\frac{11!}{1! \\cdot 4! \\cdot 4! \\cdot 2!} = 34,650$$ distinct arrangements."
        ]
      },
      {
        id: "discussion-binomial",
        title: "The Binomial Theorem and Pascal's Triangle",
        type: "text",
        paragraphs: [
          "The Binomial Theorem expands $(x + y)^n$:",
          "$$(x + y)^n = \\sum_{r=0}^{n} C(n,r) x^{n-r} y^r$$",
          "Pascal's Triangle arranges binomial coefficients. Each entry is the sum of the two entries above it. Row n contains $C(n,0)$ through $C(n,n)$."
        ]
      },
      {
        id: "discussion-keyterms",
        title: "Key Terms",
        type: "keyterms",
        terms: [
          { term: "Fundamental Counting Principle", def: "If one event in m ways and another in n ways, both occur in m \u00d7 n ways." },
          { term: "Factorial", def: "$n! = n \\times (n-1) \\times (n-2) \\times \\cdots \\times 1$. $0! = 1$." },
          { term: "Permutation", def: "Order matters. $P(n,r) = n!/(n-r)!$" },
          { term: "Combination", def: "Order doesn't matter. $C(n,r) = n!/[r!(n-r)!]$" },
          { term: "Binomial Coefficient", def: "$C(n,r)$ in $(x + y)^n$, written as $\\binom{n}{r}$." },
          { term: "Binomial Theorem", def: "$(x + y)^n = \\sum C(n,r) x^{n-r} y^r$" },
          { term: "Pascal's Triangle", def: "Triangular array of binomial coefficients." },
          { term: "With Replacement", def: "Selected item returned before next draw." },
          { term: "Without Replacement", def: "Selected item not returned. Most formulas assume this." }
        ]
      },
      {
        id: "examples-1",
        title: "Examples",
        type: "text",
        paragraphs: [
          "Example 1: Choose a President, VP, and Treasurer from 8 members. FCP: $8 \\times 7 \\times 6 = 336$.",
          "Using permutations: $P(8,3) = \\frac{8!}{5!} = \\frac{40320}{120} = 336$.",
          "Example 2: Choose a team of 5 from 12 athletes.",
          "$C(12,5) = \\frac{12!}{5!\\times7!} = \\frac{12\\times11\\times10\\times9\\times8}{5\\times4\\times3\\times2\\times1} = \\frac{95040}{120} = 792$"
        ]
      },
      {
        id: "summary",
        title: "Summary",
        type: "text",
        paragraphs: [
          "The Fundamental Counting Principle: when events occur in sequence, multiply the number of ways each can occur.",
          "Permutations ($P(n,r) = n!/(n-r)!$) apply when order matters. Combinations ($C(n,r) = n!/[r!(n-r)!]$) when order does not. Circular: $(n-1)!$. With repetition: divide by factorials of identical items.",
          "The Binomial Theorem and Pascal's Triangle connect combinatorics to algebra. Applications extend to probability, computer science, and coding theory."
        ]
      },
      {
        id: "keyterms-final",
        title: "Key Terms",
        type: "bullets",
        bullets: ["Fundamental Counting Principle", "Factorial", "Permutation", "Combination", "Binomial Coefficient", "Binomial Theorem"]
      },
      {
        id: "practice",
        title: "Practice Problems",
        type: "bullets",
        bullets: [
          "1. A password has 4 letters followed by 2 digits. How many passwords if letters/digits can repeat?",
          "2. How many distinct ways can the letters in STATISTICS be arranged?",
          "3. Seat 7 people around a circular table if two must sit together.",
          "4. Choose a committee of 3 from 10 candidates. What if they have President, VP, Secretary roles?",
          "5. How many 3-digit numbers from digits 1-5 with no repetition?"
        ]
      },
      {
        id: "quiz",
        title: "Quiz",
        type: "quiz",
        quiz: [
          { statement: "The FCP applies only to two sequential events.", answer: false },
          { statement: "For positive n, n! = n \u00d7 (n-1)!.", answer: true },
          { statement: "$P(n,r) = C(n,r) \\times r!$ for all valid n, r.", answer: true },
          { statement: "Selecting 3 from 10 without order uses $P(10,3)$.", answer: false },
          { statement: "Arranging BOOK letters = 4!.", answer: false },
          { statement: "In Pascal's Triangle, each row sums to $2^n$.", answer: true },
          { statement: "$C(n,r)$ is undefined when r > n.", answer: true },
          { statement: "$(x + y)^3$ expands to 3 terms.", answer: false },
          { statement: "Sampling with replacement changes the count.", answer: true },
          { statement: "Arranging n distinct objects in a circle = $(n-1)!$.", answer: true }
        ]
      },
    ]
  },
  {
    id: "lesson3",
    number: 3,
    title: "Probability Rules & Conditional Probability",
    sections: [
      {
        id: "outcomes",
        title: "Learning Outcomes",
        type: "bullets",
        bullets: [
          "Calculate probabilities using addition and multiplication rules",
          "Apply conditional probability and Bayes' Theorem to solve dependent event problems"
        ]
      },
      {
        id: "resources",
        title: "Resources Needed",
        type: "bullets",
        bullets: [
          "Calculator or Computing Devices",
          "Whiteboard or Presentation Tools",
          "Pen and Paper",
          "Examples and Problems"
        ]
      },
      {
        id: "discussion-intro",
        title: "Introduction to Probability Rules",
        type: "text",
        paragraphs: [
          "Probability rules form the foundation of probabilistic reasoning. They allow us to calculate complex event probabilities from simpler ones. Whether analyzing medical diagnoses, financial risk, or ML classifiers, these rules provide the framework for rational decision-making under uncertainty.",
          "Core rules: complement, addition, and multiplication. Each handles a specific aspect of probabilistic reasoning."
        ]
      },
      {
        id: "discussion-complement",
        title: "The Complement Rule",
        type: "text",
        paragraphs: [
          "For any event A, the complement A' represents all outcomes not in A.",
          "$$P(A') = 1 - P(A) \\quad \\text{and} \\quad P(A) = 1 - P(A')$$",
          "Useful when the complement is easier to calculate than the original event."
        ]
      },
      {
        id: "discussion-addition",
        title: "The Addition Rule",
        type: "text",
        paragraphs: [
          "Calculates the probability that at least one of two events occurs:",
          "$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$",
          "Subtract the intersection to correct double-counting. For mutually exclusive events, $P(A \\cap B) = 0$, so $P(A \\cup B) = P(A) + P(B)$."
        ]
      },
      {
        id: "discussion-multiplication",
        title: "The Multiplication Rule",
        type: "text",
        paragraphs: [
          "Calculates the probability that two events both occur:",
          "$$P(A \\cap B) = P(A) \\times P(B|A) = P(B) \\times P(A|B)$$",
          "For independent events: $P(A \\cap B) = P(A) \\times P(B)$."
        ]
      },
      {
        id: "discussion-conditional",
        title: "Conditional Probability",
        type: "text",
        paragraphs: [
          "The probability of one event given another has occurred:",
          "$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$",
          "This recalculates probabilities within a restricted sample space. If $P(A|B) = P(A)$, the events are independent."
        ]
      },
      {
        id: "discussion-independence",
        title: "Independence and Dependence",
        type: "text",
        paragraphs: [
          "Events A and B are independent if:",
          "$$P(A \\cap B) = P(A) \\times P(B)$$",
          "Equivalently: $P(A|B) = P(A)$ and $P(B|A) = P(B)$. If not satisfied, events are dependent."
        ]
      },
      {
        id: "discussion-bayes",
        title: "Bayes' Theorem",
        type: "text",
        paragraphs: [
          "Bayes' Theorem finds $P(B|A)$ when we know $P(A|B)$, $P(A)$, and $P(B)$:",
          "$$P(B|A) = \\frac{P(A|B) \\cdot P(B)}{P(A)}$$",
          "P(B) is the prior probability, P(A|B) is the likelihood, and P(B|A) is the posterior probability. Used extensively in medical diagnosis, spam filtering, and machine learning."
        ]
      },
      {
        id: "discussion-sens-spec",
        title: "Sensitivity and Specificity",
        type: "text",
        paragraphs: [
          "Sensitivity (true positive rate) = $P(\\text{Positive} \\mid \\text{Disease})$. Specificity (true negative rate) = $P(\\text{Negative} \\mid \\text{No Disease})$.",
          "False positive rate = $1 - \\text{Specificity}$. False negative rate = $1 - \\text{Sensitivity}$.",
          "When disease prevalence is low, even a test with high sensitivity and specificity can produce mostly false positives (false positive paradox)."
        ]
      },
      {
        id: "discussion-total-probability",
        title: "The Law of Total Probability",
        type: "text",
        paragraphs: [
          "If events $B_1, B_2, ..., B_n$ partition the sample space (mutually exclusive and exhaustive):",
          "$$P(A) = \\sum_i P(A|B_i) P(B_i)$$"
        ]
      },
      {
        id: "discussion-keyterms",
        title: "Key Terms",
        type: "keyterms",
        terms: [
          { term: "Complement Rule", def: "$P(A') = 1 - P(A)$." },
          { term: "Addition Rule", def: "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$." },
          { term: "Multiplication Rule", def: "$P(A \\cap B) = P(A) \\times P(B|A)$." },
          { term: "Conditional Probability", def: "$P(A|B) = P(A \\cap B) / P(B)$." },
          { term: "Bayes' Theorem", def: "$P(B|A) = P(A|B)P(B) / P(A)$." },
          { term: "Sensitivity", def: "$P(\\text{Positive} \\mid \\text{Disease})$, true positive rate." },
          { term: "Specificity", def: "$P(\\text{Negative} \\mid \\text{No Disease})$, true negative rate." },
          { term: "Prior Probability", def: "Probability before considering new evidence." },
          { term: "Posterior Probability", def: "Updated probability after new evidence." },
          { term: "Law of Total Probability", def: "$P(A) = \\sum P(A|B_i) P(B_i)$." }
        ]
      },
      {
        id: "examples-1",
        title: "Examples",
        type: "text",
        paragraphs: [
          "Example 1: Medical Test (Bayes')",
          "Disease prevalence = 0.1%. Sensitivity = 95%. False positive rate = 10%. $P(D) = 0.001$, $P(P|D) = 0.95$, $P(P|\\neg D) = 0.10$.",
          "$P(P) = (0.95)(0.001) + (0.10)(0.999) = 0.10085$",
          "$P(D|P) = (0.95)(0.001) / 0.10085 \\approx 0.94\\%$",
          "Despite positive test, only ~0.94% chance of disease because it is so rare.",
          "Example 2: Quality Control (Addition/Multiplication)",
          "$P(A\\text{ passes}) = 0.90$, $P(B\\text{ passes}) = 0.85$. $P(\\text{at least one passes}) = 1 - (0.10)(0.15) = 0.985$.",
          "Example 3: Factory Machines",
          "Machine A: 50% of bulbs, 2% defective. B: 30%, 3% defective. C: 20%, 4% defective.",
          "$P(D) = (0.50)(0.02) + (0.30)(0.03) + (0.20)(0.04) = 0.027$",
          "$P(A|D) = (0.50)(0.02) / 0.027 \\approx 37\\%$",
          "Example 4: Spam Filter",
          "80% of email is spam. Filter sensitivity = 95%, specificity = 90%. $P(S|F) \\approx 97.4\\%$."
        ]
      },
      {
        id: "summary",
        title: "Summary",
        type: "text",
        paragraphs: [
          "The complement rule handles negation, the addition rule manages combined events while avoiding double-counting, and the multiplication rule captures sequential events.",
          "Conditional probability incorporates information about other events. Independence means one event tells nothing about another. Dependence means events are linked.",
          "Bayes' Theorem updates beliefs based on evidence, transforming priors into posteriors. Sensitivity and Specificity measure test accuracy. The Law of Total Probability partitions complex problems into manageable parts."
        ]
      },
      {
        id: "keyterms-final",
        title: "Key Terms",
        type: "bullets",
        bullets: ["Complement Rule", "Addition Rule", "Multiplication Rule", "Conditional Probability", "Bayes' Theorem", "Sensitivity", "Specificity"]
      },
      {
        id: "practice",
        title: "Practice Problems",
        type: "bullets",
        bullets: [
          "1. A disease affects 2% of the population. A test has 90% sensitivity and 85% specificity. If positive, what is P(disease)?",
          "2. Roll two dice. Find P(sum \u2265 10 | at least one shows 6).",
          "3. 5% have a genetic marker. Test has 99% sensitivity and 97% specificity. If positive, P(has marker)?",
          "4. Draw 3 cards without replacement. P(all hearts)?"
        ]
      },
      {
        id: "quiz",
        title: "Quiz",
        type: "quiz",
        quiz: [
          { statement: "For mutually exclusive events, $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.", answer: false },
          { statement: "Conditional probability requires events to be independent.", answer: false },
          { statement: "In Bayes' Theorem, the prior is the probability before new evidence.", answer: true },
          { statement: "If A and B are independent, $P(A|B) = P(A)$ and $P(B|A) = P(B)$.", answer: true },
          { statement: "The Law of Total Probability requires partition events to be independent.", answer: false },
          { statement: "$P(A \\cap B \\cap C)$ for three independent events = $P(A) \\times P(B) \\times P(C)$.", answer: true },
          { statement: "The complement of 'at least one' is 'none'.", answer: true },
          { statement: "$P(A|B) + P(A'|B) = 1$", answer: true },
          { statement: "If $P(A|B) = 0$, then A and B are mutually exclusive.", answer: true },
          { statement: "Bayes' Theorem only applies to medical diagnosis.", answer: false }
        ]
      },
    ]
  }
]
