Data Structures Journal – Arrays and Strings

1. Aim

To understand and implement basic operations on arrays and strings using the C programming language and learn how these data structures are used to solve real-world problems.

2. Introduction to Arrays

An array is a linear data structure that stores multiple elements of the same data type in contiguous memory locations.

Characteristics

- Stores elements of the same data type.
- Uses index numbers to access elements.
- Indexing starts from 0 in C.
- Has a fixed size after declaration.
- Provides direct access to elements.

Syntax

data_type array_name[size];

Example:

int marks[5] = {85, 90, 75, 80, 95};

3. Array Operations

The following operations are practised:

1. Array traversal.
2. Array insertion.
3. Array deletion.
4. Linear search.
5. Binary search.
6. Finding maximum and minimum elements.
7. Sorting an array.
8. Reversing an array.
9. Finding the sum and average of elements.
10. Merging two arrays.

4. C Programs – Arrays

Program 1: Array Traversal

Aim: To display all elements of an array.

#include <stdio.h>

int main() {
    int a[5] = {10, 20, 30, 40, 50};

    for (int i = 0; i < 5; i++) {
        printf("%d ", a[i]);
    }

    return 0;
}

Output:

10 20 30 40 50

Program 2: Array Insertion

Aim: To insert an element at a specified position.

#include <stdio.h>

int main() {
    int a[10] = {10, 20, 30, 40, 50};
    int n = 5, pos = 2, value = 25;

    for (int i = n; i >= pos; i--) {
        a[i] = a[i - 1];
    }

    a[pos - 1] = value;
    n++;

    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }

    return 0;
}

Output:

10 25 20 30 40 50

Program 3: Array Deletion

Aim: To delete an element from a specified position.

#include <stdio.h>

int main() {
    int a[5] = {10, 20, 30, 40, 50};
    int n = 5, pos = 3;

    for (int i = pos - 1; i < n - 1; i++) {
        a[i] = a[i + 1];
    }

    n--;

    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }

    return 0;
}

Output:

10 20 40 50

Program 4: Linear Search

Aim: To find an element using linear search.

#include <stdio.h>

int main() {
    int a[] = {10, 20, 30, 40, 50};
    int key = 30, found = 0;

    for (int i = 0; i < 5; i++) {
        if (a[i] == key) {
            printf("Element found at position %d", i + 1);
            found = 1;
            break;
        }
    }

    if (!found)
        printf("Element not found");

    return 0;
}

Output:

Element found at position 3

Program 5: Find Largest and Smallest Element

Aim: To find the maximum and minimum elements.

#include <stdio.h>

int main() {
    int a[] = {25, 10, 45, 5, 30};
    int max = a[0], min = a[0];

    for (int i = 1; i < 5; i++) {
        if (a[i] > max)
            max = a[i];

        if (a[i] < min)
            min = a[i];
    }

    printf("Largest = %d\n", max);
    printf("Smallest = %d", min);

    return 0;
}

Output:

Largest = 45
Smallest = 5

Program 6: Reverse an Array

Aim: To reverse the elements of an array.

#include <stdio.h>

int main() {
    int a[] = {10, 20, 30, 40, 50};
    int start = 0, end = 4, temp;

    while (start < end) {
        temp = a[start];
        a[start] = a[end];
        a[end] = temp;

        start++;
        end--;
    }

    for (int i = 0; i < 5; i++) {
        printf("%d ", a[i]);
    }

    return 0;
}

Output:

50 40 30 20 10

5. Introduction to Strings

A string is a sequence of characters terminated by a null character ("\0") in C.

Declaration

char name[20] = "Pradeep";

Important String Functions

Header file: "#include <string.h>"

Function| Purpose
strlen()| Finds string length
strcpy()| Copies a string
strcat()| Joins two strings
strcmp()| Compares two strings

6. C Programs – Strings

Program 1: Find String Length

#include <stdio.h>
#include <string.h>

int main() {
    char str[] = "Computer";

    printf("Length = %d", (int)strlen(str));

    return 0;
}

Output:

Length = 8

Program 2: Reverse a String

#include <stdio.h>
#include <string.h>

int main() {
    char str[] = "HELLO";
    int len = strlen(str);

    for (int i = len - 1; i >= 0; i--) {
        printf("%c", str[i]);
    }

    return 0;
}

Output:

OLLEH

Program 3: Check Palindrome String

#include <stdio.h>
#include <string.h>

int main() {
    char str[] = "MADAM";
    int len = strlen(str);
    int flag = 1;

    for (int i = 0; i < len / 2; i++) {
        if (str[i] != str[len - i - 1]) {
            flag = 0;
            break;
        }
    }

    if (flag)
        printf("Palindrome");
    else
        printf("Not Palindrome");

    return 0;
}

Output:

Palindrome

Program 4: Count Vowels and Consonants

#include <stdio.h>
#include <ctype.h>

int main() {
    char str[] = "Computer Science";
    int vowels = 0, consonants = 0;

    for (int i = 0; str[i] != '\0'; i++) {
        char ch = tolower((unsigned char)str[i]);

        if (ch >= 'a' && ch <= 'z') {
            if (ch == 'a' || ch == 'e' || ch == 'i' ||
                ch == 'o' || ch == 'u')
                vowels++;
            else
                consonants++;
        }
    }

    printf("Vowels = %d\n", vowels);
    printf("Consonants = %d", consonants);

    return 0;
}

Output:

Vowels = 5
Consonants = 10

7. Time Complexity

Operation| Time Complexity
Array traversal| O(n)
Array insertion| O(n)
Array deletion| O(n)
Linear search| O(n)
Binary search| O(log n)
Array reversal| O(n)
String length| O(n)
String reversal| O(n)
String comparison| O(n)

Note: Binary search requires a sorted array.

8. Real-World Applications

Arrays

- Student mark management.
- Employee salary records.
- Sorting medicines in pharmacies.
- Maintaining book records in libraries.
- Storing temperature readings.

Strings

- Text processing applications.
- Password validation.
- Searching names and words.
- Text editors.
- Comparing usernames.

9. Advantages and Disadvantages

Arrays

Advantages

- Easy to access elements using indices.
- Simple to implement.
- Efficient memory access.
- Useful for storing similar data.

Disadvantages

- Fixed size.
- Insertion and deletion can be costly.
- Stores elements of the same data type.

Strings

Advantages

- Useful for storing text.
- Supports many built-in library functions.
- Useful for searching and manipulating text.

Disadvantages

- Requires careful memory management.
- Fixed-size character arrays can overflow if handled incorrectly.
- Null termination must be maintained.

10. Learning Outcomes

After completing this practice, I learned:

- How arrays store and organize data.
- How to perform insertion and deletion.
- How to search and sort elements.
- How to manipulate strings in C.
- How to use string library functions.
- How to analyse time complexity.
- How arrays and strings solve real-world problems.

11. Conclusion

Arrays and strings are fundamental linear data structures in C programming. Practising their operations improves problem-solving skills and provides a strong foundation for learning advanced data structures such as linked lists, stacks, queues and trees.

---

Subject: Data Structures Using C
Topic: Arrays and Strings
Status: Practical Programs and Concepts
