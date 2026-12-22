
// Question bank for the Online Assessment
const questions = [

    // Python Functions (Q1–Q15)

    {
        question: "Which keyword is used to define a function in Python?",
        options: ["function", "def", "fun", "define"],
        answer: 1
    },
    {
        question: "Which keyword is used to return a value from a function?",
        options: ["print", "break", "return", "pass"],
        answer: 2
    },
    {
        question: "What will be the output of the following code?\n\ndef add(a, b):\n    return a + b\nprint(add(10, 20))",
        options: ["10", "20", "30", "1020"],
        answer: 2
    },
    {
        question: "What does a Python function return if no return statement is specified?",
        options: ["0", "False", "None", "Error"],
        answer: 2
    },
    {
        question: "Which parameter accepts a variable number of positional arguments?",
        options: ["*args", "**kwargs", "args[]", "var"],
        answer: 0
    },
    {
        question: "Which parameter accepts a variable number of keyword arguments?",
        options: ["*args", "**kwargs", "kwargs[]", "key"],
        answer: 1
    },
    {
        question: "What will be the output?\n\ndef greet(name='Student'):\n    print('Hello', name)\ngreet()",
        options: ["Hello", "Hello Student", "Student", "Error"],
        answer: 1
    },
    {
        question: "Which statement is used to stop a function and return a value?",
        options: ["break", "stop", "return", "exit"],
        answer: 2
    },
    {
        question: "What is a function calling itself known as?",
        options: ["Iteration", "Recursion", "Inheritance", "Looping"],
        answer: 1
    },
    {
        question: "Which built-in function returns the length of an object?",
        options: ["size()", "count()", "length()", "len()"],
        answer: 3
    },
    {
        question: "What will be the output?\n\ndef square(x):\n    return x * x\nprint(square(5))",
        options: ["10", "15", "25", "55"],
        answer: 2
    },
    {
        question: "Which of the following is a lambda function?",
        options: [
            "A function without a name",
            "A class",
            "A loop",
            "A module"
        ],
        answer: 0
    },
    {
        question: "Which keyword is used to create an anonymous function?",
        options: ["def", "lambda", "anonymous", "function"],
        answer: 1
    },
    {
        question: "What will be the output?\n\ndef multiply(a, b=2):\n    return a * b\nprint(multiply(5))",
        options: ["5", "7", "10", "Error"],
        answer: 2
    },
    {
        question: "Which statement passes a function without performing any operation?",
        options: ["break", "continue", "pass", "return"],
        answer: 2
    },

    // Python Classes and Objects (Q16–Q30)

    {
        question: "Which keyword is used to define a class in Python?",
        options: ["def", "object", "class", "struct"],
        answer: 2
    },
    {
        question: "What is an object in Python?",
        options: [
            "A function",
            "An instance of a class",
            "A loop",
            "A module"
        ],
        answer: 1
    },
    {
        question: "Which method is commonly used as a constructor in Python?",
        options: ["__start__()", "__main__()", "__create__()", "__init__()"],
        answer: 3
    },
    {
        question: "What does self represent in a Python class?",
        options: [
            "The parent class",
            "The current object",
            "A global variable",
            "A function"
        ],
        answer: 1
    },
    {
        question: "What will be the output?\n\nclass Student:\n    def display(self):\n        print('MCA')\ns = Student()\ns.display()",
        options: ["Student", "display", "MCA", "Error"],
        answer: 2
    },
    {
        question: "Which operator accesses object attributes and methods?",
        options: ["->", ".", "::", "#"],
        answer: 1
    },
    {
        question: "What will be the output?\n\nclass Person:\n    def __init__(self, name):\n        self.name = name\np = Person('Prem')\nprint(p.name)",
        options: ["Person", "name", "Prem", "Error"],
        answer: 2
    },
    {
        question: "Which function checks whether an object belongs to a particular class?",
        options: ["type()", "check()", "isinstance()", "object()"],
        answer: 2
    },
    {
        question: "What is a class in Python?",
        options: [
            "A blueprint for creating objects",
            "A loop",
            "A variable",
            "A conditional statement"
        ],
        answer: 0
    },
    {
        question: "What will be the output?\n\nclass Test:\n    x = 10\nt = Test()\nprint(t.x)",
        options: ["0", "10", "x", "Error"],
        answer: 1
    },
    {
        question: "Which method is automatically called when an object is created?",
        options: ["display()", "start()", "__init__()", "main()"],
        answer: 2
    },
    {
        question: "What is an instance variable?",
        options: [
            "A variable shared by all classes",
            "A variable belonging to an object",
            "A global variable",
            "A loop variable"
        ],
        answer: 1
    },
    {
        question: "What will be the output?\n\nclass Student:\n    def __init__(self):\n        self.name = 'Rahul'\ns = Student()\nprint(s.name)",
        options: ["Student", "Rahul", "name", "Error"],
        answer: 1
    },
    {
        question: "Which function returns the type of an object?",
        options: ["typeof()", "type()", "class()", "object()"],
        answer: 1
    },
    {
        question: "What is the correct way to create an object of class Student?",
        options: [
            "Student = object",
            "Student()",
            "new Student",
            "class Student()"
        ],
        answer: 1
    },

    // Python Single Inheritance (Q31–Q45)

    {
        question: "What is inheritance in Python?",
        options: [
            "Creating a loop",
            "Acquiring properties and methods of another class",
            "Defining a function",
            "Creating a variable"
        ],
        answer: 1
    },
    {
        question: "What is single inheritance?",
        options: [
            "One class inherits from one parent class",
            "One class inherits from multiple classes",
            "Multiple classes inherit from one class",
            "A class inherits from itself"
        ],
        answer: 0
    },
    {
        question: "Which function is commonly used to call the parent class constructor?",
        options: ["parent()", "this()", "super()", "base()"],
        answer: 2
    },
    {
        question: "What will be the output?\n\nclass A:\n    def show(self):\n        print('Parent Class')\nclass B(A):\n    pass\nobj = B()\nobj.show()",
        options: ["Child Class", "Parent Class", "B", "Error"],
        answer: 1
    },
    {
        question: "In class Dog(Animal), which class is the parent class?",
        options: ["Dog", "Animal", "Both", "None"],
        answer: 1
    },
    {
        question: "What is one major advantage of inheritance?",
        options: [
            "Code reusability",
            "Code duplication",
            "Slower execution",
            "Memory wastage"
        ],
        answer: 0
    },
    {
        question: "What will be the output?\n\nclass Human:\n    def __init__(self):\n        self.eyes = 2\nclass Male(Human):\n    pass\nm = Male()\nprint(m.eyes)",
        options: ["0", "1", "2", "Error"],
        answer: 2
    },
    {
        question: "Which is the correct syntax for single inheritance in Python?",
        options: [
            "class B inherits A:",
            "class B(A):",
            "class B extends A:",
            "class B -> A:"
        ],
        answer: 1
    },
    {
        question: "What is method overriding in Python?",
        options: [
            "Defining a new variable",
            "Calling a function repeatedly",
            "Redefining a parent class method in the child class",
            "Deleting a parent class"
        ],
        answer: 2
    },
    {
        question: "What will be the output?\n\nclass A:\n    def show(self):\n        print('Class A')\nclass B(A):\n    def show(self):\n        print('Class B')\nobj = B()\nobj.show()",
        options: ["Class A", "Class B", "A", "Error"],
        answer: 1
    },
    {
        question: "What is the child class also known as?",
        options: ["Base class", "Parent class", "Derived class", "Main class"],
        answer: 2
    },
    {
        question: "What is the parent class also known as?",
        options: ["Derived class", "Base class", "Child class", "Object instance"],
        answer: 1
    },
    {
        question: "What will be the output?\n\nclass A:\n    x = 100\nclass B(A):\n    pass\nobj = B()\nprint(obj.x)",
        options: ["0", "100", "B", "Error"],
        answer: 1
    },
    {
        question: "Which symbol is used to specify the parent class?",
        options: ["[ ]", "( )", "{ }", "< >"],
        answer: 1
    },
    {
        question: "Can a child class access public methods of its parent class?",
        options: ["Yes", "No", "Only with import", "Only with return"],
        answer: 0
    },

    // Python OOP Concepts and Method Overriding (Q46–Q60)

    {
        question: "What does OOP stand for?",
        options: [
            "Object-Oriented Programming",
            "Object Operating Process",
            "Open Object Programming",
            "Ordered Operation Program"
        ],
        answer: 0
    },
    {
        question: "Which of the following is a major concept of OOP?",
        options: ["Looping", "Encapsulation", "Compilation", "Iteration"],
        answer: 1
    },
    {
        question: "What is encapsulation?",
        options: [
            "Combining data and methods into a single unit",
            "Creating multiple loops",
            "Deleting objects",
            "Repeating code"
        ],
        answer: 0
    },
    {
        question: "What is polymorphism?",
        options: [
            "One name with many forms",
            "One class only",
            "Creating variables",
            "Hiding files"
        ],
        answer: 0
    },
    {
        question: "What will be the output?\n\nclass A:\n    def display(self):\n        print('A')\nclass B(A):\n    def display(self):\n        print('B')\nobj = B()\nobj.display()",
        options: ["A", "B", "AB", "Error"],
        answer: 1
    },
    {
        question: "Which method is used to access the parent class implementation?",
        options: ["parent()", "super()", "base()", "this()"],
        answer: 1
    },
    {
        question: "What is abstraction in Python?",
        options: [
            "Hiding implementation details",
            "Showing all internal code",
            "Creating objects only",
            "Repeating statements"
        ],
        answer: 0
    },
    {
        question: "Which module provides support for abstract base classes?",
        options: ["math", "random", "abc", "os"],
        answer: 2
    },
    {
        question: "Which decorator is used to define an abstract method?",
        options: [
            "@staticmethod",
            "@abstractmethod",
            "@classmethod",
            "@property"
        ],
        answer: 1
    },
    {
        question: "What will be the output?\n\nclass A:\n    def show(self):\n        print('Hello')\nclass B(A):\n    pass\nb = B()\nb.show()",
        options: ["B", "Hello", "A", "Error"],
        answer: 1
    },
    {
        question: "Which OOP concept allows the same method name to behave differently?",
        options: [
            "Inheritance",
            "Encapsulation",
            "Polymorphism",
            "Abstraction"
        ],
        answer: 2
    },
    {
        question: "What is the purpose of the pass statement in a class?",
        options: [
            "To terminate the class",
            "To define an empty class body",
            "To create an object",
            "To inherit another class"
        ],
        answer: 1
    },
    {
        question: "What will be the output?\n\nclass Animal:\n    def sound(self):\n        print('Animal Sound')\nclass Dog(Animal):\n    def sound(self):\n        print('Bark')\nd = Dog()\nd.sound()",
        options: ["Animal Sound", "Bark", "Dog", "Error"],
        answer: 1
    },
    {
        question: "Which of the following is used to delete an object attribute?",
        options: ["remove", "delete", "del", "clear"],
        answer: 2
    },
    {
        question: "Which function returns all attributes and methods of an object?",
        options: ["help()", "dir()", "type()", "id()"],
        answer: 1
    },

    // Additional Python fundamentals and OOP questions (Q61–Q100)
    {
        question: "What is the purpose of the __str__() method in Python?",
        options: ["To return a readable string representation of an object", "To delete an object", "To create a class", "To compare two objects"],
        answer: 0
    },
    {
        question: "Which keyword is used to handle an exception?",
        options: ["catch", "try", "error", "throw"],
        answer: 1
    },
    {
        question: "Which block executes whether an exception occurs or not?",
        options: ["except", "else", "finally", "raise"],
        answer: 2
    },
    {
        question: "Which keyword is used to raise an exception manually?",
        options: ["throw", "raise", "except", "assert"],
        answer: 1
    },
    {
        question: "What is the output of len('Python')?",
        options: ["5", "6", "7", "Error"],
        answer: 1
    },
    {
        question: "Which collection does not allow duplicate elements?",
        options: ["List", "Tuple", "Set", "Dictionary"],
        answer: 2
    },
    {
        question: "Which brackets are used to create a dictionary?",
        options: ["[]", "()", "{}", "<>"],
        answer: 2
    },
    {
        question: "Which method adds one item to the end of a list?",
        options: ["append()", "add()", "insertEnd()", "extendOne()"],
        answer: 0
    },
    {
        question: "Which method removes and returns the last item of a list by default?",
        options: ["remove()", "delete()", "pop()", "discard()"],
        answer: 2
    },
    {
        question: "What is the result of bool(0)?",
        options: ["True", "False", "None", "Error"],
        answer: 1
    },
    {
        question: "Which operator checks whether two values are equal?",
        options: ["=", "==", "!=", "==="],
        answer: 1
    },
    {
        question: "Which keyword skips the current loop iteration?",
        options: ["break", "pass", "continue", "return"],
        answer: 2
    },
    {
        question: "What does range(1, 5) generate?",
        options: ["1, 2, 3, 4, 5", "1, 2, 3, 4", "0, 1, 2, 3, 4", "2, 3, 4, 5"],
        answer: 1
    },
    {
        question: "Which statement is used to import the math module?",
        options: ["include math", "using math", "import math", "require(math)"],
        answer: 2
    },
    {
        question: "Which function converts a numeric string to an integer?",
        options: ["str()", "int()", "float()", "number()"],
        answer: 1
    },
    {
        question: "What is the output of 'Py' + 'thon'?",
        options: ["Py thon", "Python", "Py+thon", "Error"],
        answer: 1
    },
    {
        question: "Which file mode opens a file for appending?",
        options: ["r", "w", "a", "x"],
        answer: 2
    },
    {
        question: "Which method reads the entire contents of a file?",
        options: ["read()", "readline()", "readchar()", "fetch()"],
        answer: 0
    },
    {
        question: "What does the with statement help manage when working with files?",
        options: ["Loops", "Resources and automatic file closing", "Inheritance", "Variables"],
        answer: 1
    },
    {
        question: "Which module is commonly used to work with dates and times?",
        options: ["datetime", "calendar_only", "timeclass", "dateutil_builtin"],
        answer: 0
    },
    {
        question: "What is a module in Python?",
        options: ["A single variable", "A Python file containing code", "A loop structure", "An object instance"],
        answer: 1
    },
    {
        question: "Which built-in function returns the largest item in an iterable?",
        options: ["high()", "largest()", "max()", "top()"],
        answer: 2
    },
    {
        question: "What is the output of 7 // 2?",
        options: ["3.5", "4", "3", "2"],
        answer: 2
    },
    {
        question: "What is the output of 2 ** 3?",
        options: ["5", "6", "8", "9"],
        answer: 2
    },
    {
        question: "Which statement defines an empty class body temporarily?",
        options: ["empty", "skip", "pass", "null"],
        answer: 2
    },
    {
        question: "What is duck typing based on?",
        options: ["The object's name", "The object's behavior and supported operations", "The object's memory address", "The object's file extension"],
        answer: 1
    },
    {
        question: "Which special method overloads the + operator?",
        options: ["__add__()", "__plus__()", "__sum__()", "__join__()"],
        answer: 0
    },
    {
        question: "What does isinstance(obj, MyClass) check?",
        options: ["Whether obj is a string", "Whether obj is an instance of MyClass or its subclass", "Whether MyClass is empty", "Whether obj is callable"],
        answer: 1
    },
    {
        question: "Which function checks whether an object can be called like a function?",
        options: ["call()", "isfunction()", "callable()", "invoke()"],
        answer: 2
    },
    {
        question: "What is the purpose of @staticmethod?",
        options: ["To define a method that receives self automatically", "To define a method that does not receive self or cls automatically", "To create an abstract class", "To override a constructor"],
        answer: 1
    },
    {
        question: "Which decorator defines a class method?",
        options: ["@classmethod", "@staticmethod", "@property", "@class"],
        answer: 0
    },
    {
        question: "What is the first parameter conventionally named in an instance method?",
        options: ["cls", "this", "self", "object"],
        answer: 2
    },
    {
        question: "What does encapsulation help achieve?",
        options: ["Bundling data and methods and controlling access", "Repeating code", "Converting data types", "Sorting lists"],
        answer: 0
    },
    {
        question: "Which inheritance type has one child class inheriting from multiple parent classes?",
        options: ["Single", "Multiple", "Multilevel", "Hierarchical"],
        answer: 1
    },
    {
        question: "What is multilevel inheritance?",
        options: ["One class inherits from two parents", "A class inherits from a child class only", "A class derives from a class that itself derives from another class", "Many child classes inherit from one parent"],
        answer: 2
    },
    {
        question: "Which built-in function can return an iterator from an iterable?",
        options: ["iter()", "nextall()", "loop()", "iterator()"],
        answer: 0
    },
    {
        question: "Which function retrieves the next item from an iterator?",
        options: ["iter()", "next()", "advance()", "step()"],
        answer: 1
    },
    {
        question: "What is a generator function commonly identified by?",
        options: ["Using yield", "Using print", "Using global", "Using import"],
        answer: 0
    },
    {
        question: "Which keyword is used to create an anonymous function?",
        options: ["def", "lambda", "yield", "async"],
        answer: 1
    },
    {
        question: "What does the __name__ variable contain when a Python file is run directly?",
        options: ["'main'", "'__main__'", "The file extension", "The class name"],
        answer: 1
    },
];
