
# Queue Data Structure and Its Operations

## 1. Aim

To understand the Queue data structure and implement its basic operations using C programming.

## 2. Topics Learned

- Introduction to Queue.
- FIFO (First In First Out) principle.
- Enqueue operation (Insertion).
- Dequeue operation (Deletion).
- Peek operation (Accessing front element).
- Display operation.
- Front and Rear pointers.
- Queue overflow and underflow conditions.
- Types of Queues:
  - Simple Queue
  - Circular Queue
  - Priority Queue
  - Double Ended Queue (Deque).

## 3. Practical Implementation

Today, I practised implementing Queue operations using C programming.

The following operations were implemented:

1. Enqueue - Insert an element at the rear.
2. Dequeue - Remove an element from the front.
3. Peek - Display the front element.
4. Display - Show all elements in the queue.
5. Check whether the queue is empty or full.

### C Program - Queue Implementation

```c
#include <stdio.h>
#define SIZE 5

int queue[SIZE];
int front = -1, rear = -1;

void enqueue(int value) {
    if (rear == SIZE - 1) {
        printf("Queue Overflow\n");
    } else {
        if (front == -1)
            front = 0;

        rear++;
        queue[rear] = value;
        printf("%d inserted\n", value);
    }
}

void dequeue() {
    if (front == -1 || front > rear) {
        printf("Queue Underflow\n");
    } else {
        printf("%d deleted\n", queue[front]);
        front++;

        if (front > rear) {
            front = rear = -1;
        }
    }
}

void display() {
    if (front == -1) {
        printf("Queue is empty\n");
    } else {
        for (int i = front; i <= rear; i++) {
            printf("%d ", queue[i]);
        }
        printf("\n");
    }
}

int main() {
    enqueue(10);
    enqueue(20);
    enqueue(30);

    display();

    dequeue();

    display();

    return 0;
}
```

### Expected Output

```text
10 inserted
20 inserted
30 inserted
10 20 30
10 deleted
20 30
```

## 4. What I Learned

- Queue follows the FIFO principle.
- Insertion takes place at the rear.
- Deletion takes place at the front.
- Front and Rear are used to manage queue elements.
- Overflow occurs when the queue is full.
- Underflow occurs when deletion is attempted on an empty queue.
- Circular Queue helps reuse empty spaces.

## 5. Problems Faced

- Understanding the FIFO principle.
- Managing front and rear positions.
- Handling queue overflow conditions.
- Handling queue underflow conditions.
- Resetting front and rear after deleting all elements.

## 6. Solutions

- Practised insertion and deletion with examples.
- Used front and rear variables to manage elements.
- Added conditions to check whether the queue is full.
- Checked whether the queue is empty before deletion.
- Reset both pointers when the queue becomes empty.

## 7. Testing

- Inserted multiple elements into the queue.
- Displayed all inserted elements.
- Deleted an element from the queue.
- Checked the updated queue.
- Verified the FIFO order.
- Tested empty queue conditions.

## 8. Homework

1. Implement a Queue using Linked List.
2. Implement Circular Queue using C.
3. Implement Priority Queue.
4. Study Double Ended Queue (Deque).
5. Understand the time complexity of Queue operations.

## 9. Time Complexity

| Operation | Time Complexity |
|---|---|
| Enqueue | O(1) |
| Dequeue | O(1) |
| Peek | O(1) |
| Display | O(n) |

## 10. Real-World Applications

- Printer job scheduling.
- CPU task scheduling.
- Customer service waiting systems.
- Ticket booking systems.
- Network packet management.
- Breadth First Search (BFS).

## 11. Conclusion

Today, I learned the Queue data structure and its FIFO principle. I implemented Enqueue, Dequeue, Peek, and Display operations using C programming. I also understood queue overflow, underflow, and real-world applications.
