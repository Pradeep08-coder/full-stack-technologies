Data Structures Journal – Linked List

1. Aim

To understand the concept of linked lists and implement different types of linked lists and their operations using the C programming language.

2. Introduction to Linked List

A linked list is a linear data structure in which elements are stored in separate memory locations called nodes.

Each node contains:

1. Data – Stores the value.
2. Pointer – Stores the address of the next node.

Structure of a Node

struct node {
    int data;
    struct node *next;
};

Representation

HEAD
  |
  v
+------+------+
|  10  |  o---|---->
+------+------+
                 +------+------+
                 |  20  |  o---|---->
                 +------+------+
                                  +------+------+
                                  |  30  | NULL |
                                  +------+------+

3. Types of Linked Lists

3.1 Singly Linked List

A singly linked list contains nodes with data and a pointer to the next node.

HEAD -> 10 -> 20 -> 30 -> NULL

Characteristics:

- Traversal is possible only in the forward direction.
- Each node contains one pointer.
- The last node points to NULL.

3.2 Doubly Linked List

A doubly linked list contains two pointers:

- Previous pointer.
- Next pointer.

NULL <- 10 <-> 20 <-> 30 -> NULL

Characteristics:

- Traversal is possible in both directions.
- Insertion and deletion can be easier when the node position is known.
- Requires additional memory for the previous pointer.

3.3 Circular Linked List

In a circular linked list, the last node points back to the first node.

       +----------------------+
       |                      |
       v                      |
HEAD -> 10 -> 20 -> 30 --------+

Characteristics:

- No NULL pointer at the end.
- Traversal can continue circularly.
- Useful in cyclic scheduling applications.

4. Basic Operations of Linked List

1. Creation – Creating nodes dynamically.
2. Traversal – Displaying all nodes.
3. Insertion at beginning.
4. Insertion at end.
5. Insertion at a specific position.
6. Deletion at beginning.
7. Deletion at end.
8. Deletion at a specific position.
9. Searching – Finding an element.
10. Counting – Finding the total number of nodes.
11. Reversing – Reversing the links between nodes.

5. C Programs – Singly Linked List

Program 1: Create and Display a Linked List

Aim: To create a singly linked list and display its elements.

#include <stdio.h>
#include <stdlib.h>

struct node {
    int data;
    struct node *next;
};

int main() {
    struct node *head = NULL, *temp, *newnode;
    int n, i;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {
        newnode = malloc(sizeof(struct node));

        if (newnode == NULL)
            return 1;

        printf("Enter data: ");
        scanf("%d", &newnode->data);

        newnode->next = NULL;

        if (head == NULL) {
            head = newnode;
            temp = newnode;
        } else {
            temp->next = newnode;
            temp = newnode;
        }
    }

    temp = head;

    printf("Linked List: ");

    while (temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }

    printf("NULL");

    while (head != NULL) {
        temp = head;
        head = head->next;
        free(temp);
    }

    return 0;
}

Sample Output:

Enter number of nodes: 3
Enter data: 10
Enter data: 20
Enter data: 30

Linked List: 10 -> 20 -> 30 -> NULL

Program 2: Insertion at Beginning

Aim: To insert a new node at the beginning.

#include <stdio.h>
#include <stdlib.h>

struct node {
    int data;
    struct node *next;
};

int main() {
    struct node *head, *newnode;

    head = malloc(sizeof(struct node));
    head->data = 20;
    head->next = NULL;

    newnode = malloc(sizeof(struct node));
    newnode->data = 10;

    newnode->next = head;
    head = newnode;

    while (head != NULL) {
        printf("%d -> ", head->data);
        head = head->next;
    }

    printf("NULL");

    return 0;
}

Output:

10 -> 20 -> NULL

Program 3: Insertion at End

Aim: To insert a node at the end of the linked list.

#include <stdio.h>
#include <stdlib.h>

struct node {
    int data;
    struct node *next;
};

int main() {
    struct node *head, *temp, *newnode;

    head = malloc(sizeof(struct node));
    head->data = 10;
    head->next = NULL;

    newnode = malloc(sizeof(struct node));
    newnode->data = 20;
    newnode->next = NULL;

    temp = head;

    while (temp->next != NULL) {
        temp = temp->next;
    }

    temp->next = newnode;

    temp = head;

    while (temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }

    printf("NULL");

    return 0;
}

Output:

10 -> 20 -> NULL

Program 4: Deletion at Beginning

Aim: To delete the first node.

#include <stdio.h>
#include <stdlib.h>

struct node {
    int data;
    struct node *next;
};

int main() {
    struct node *head, *temp;

    head = malloc(sizeof(struct node));
    head->data = 10;

    head->next = malloc(sizeof(struct node));
    head->next->data = 20;
    head->next->next = NULL;

    temp = head;
    head = head->next;

    free(temp);

    while (head != NULL) {
        printf("%d -> ", head->data);
        head = head->next;
    }

    printf("NULL");

    return 0;
}

Output:

20 -> NULL

Program 5: Searching an Element

Aim: To search for an element in a linked list.

#include <stdio.h>
#include <stdlib.h>

struct node {
    int data;
    struct node *next;
};

int main() {
    struct node *head, *temp;
    int key = 20, position = 1;

    head = malloc(sizeof(struct node));
    head->data = 10;

    head->next = malloc(sizeof(struct node));
    head->next->data = 20;
    head->next->next = NULL;

    temp = head;

    while (temp != NULL) {
        if (temp->data == key) {
            printf("Element found at position %d", position);
            break;
        }

        temp = temp->next;
        position++;
    }

    if (temp == NULL)
        printf("Element not found");

    return 0;
}

Output:

Element found at position 2

Program 6: Reverse a Linked List

Aim: To reverse a singly linked list.

#include <stdio.h>
#include <stdlib.h>

struct node {
    int data;
    struct node *next;
};

int main() {
    struct node *head, *prev = NULL;
    struct node *current, *next;

    head = malloc(sizeof(struct node));
    head->data = 10;

    head->next = malloc(sizeof(struct node));
    head->next->data = 20;

    head->next->next = malloc(sizeof(struct node));
    head->next->next->data = 30;
    head->next->next->next = NULL;

    current = head;

    while (current != NULL) {
        next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    }

    head = prev;

    while (head != NULL) {
        printf("%d -> ", head->data);
        head = head->next;
    }

    printf("NULL");

    return 0;
}

Output:

30 -> 20 -> 10 -> NULL

6. Time Complexity

Operation| Singly Linked List
Traversal| O(n)
Insertion at beginning| O(1)
Insertion at end| O(n)
Insertion after known node| O(1)
Deletion at beginning| O(1)
Deletion at end| O(n)
Searching| O(n)
Reversing| O(n)

Note: Insertion at the end becomes O(1) if a tail pointer is maintained.

7. Advantages of Linked List

- Dynamic memory allocation.
- Efficient insertion and deletion at known positions.
- Does not require contiguous memory.
- Flexible memory utilization.
- Useful for implementing other data structures.

8. Disadvantages of Linked List

- Extra memory required for pointers.
- No direct random access.
- Traversal is slower than array indexing.
- Pointer handling is more complex.
- Searching takes O(n) time.

9. Real-World Applications

1. Music playlists – Moving between songs.
2. Browser history – Navigating backward and forward.
3. Undo and redo operations – Maintaining previous actions.
4. Operating systems – Process scheduling.
5. Memory management – Managing dynamic memory blocks.
6. Image viewers – Navigating between images.
7. Round-robin scheduling – Circular linked lists.

10. Comparison of Linked Lists

Feature| Singly| Doubly| Circular
Pointers per node| 1| 2| Usually 1
Forward traversal| Yes| Yes| Yes
Backward traversal| No| Yes| No in singly circular
Last node points to| NULL| NULL| First node
Memory usage| Low| Higher| Depends on type

11. Learning Outcomes

After completing this practice, I learned:

- The concept and structure of linked lists.
- Differences between singly, doubly and circular linked lists.
- Dynamic memory allocation using malloc().
- Insertion and deletion operations.
- Searching and traversal.
- Reversing a linked list.
- Pointer manipulation in C.
- Time complexity analysis.

12. Conclusion

Linked lists are important linear data structures that allow dynamic memory allocation and efficient insertion and deletion. Understanding linked lists provides a foundation for advanced data structures such as stacks, queues, graphs and other dynamic data structures.

---

Subject: Data Structures Using C
Topic: Linked List
Programming Language: C
Status: Practical Programs and Concepts
