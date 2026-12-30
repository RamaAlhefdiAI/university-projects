-- Library Database (Year 3 - Database Systems)
-- Three tables: books, members, and loans.

CREATE TABLE books (
    book_id INT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    author VARCHAR(100) NOT NULL,
    copies INT NOT NULL
);

CREATE TABLE members (
    member_id INT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL
);

CREATE TABLE loans (
    loan_id INT PRIMARY KEY,
    book_id INT NOT NULL,
    member_id INT NOT NULL,
    loan_date DATE NOT NULL,
    return_date DATE,
    FOREIGN KEY (book_id) REFERENCES books(book_id),
    FOREIGN KEY (member_id) REFERENCES members(member_id)
);

INSERT INTO books VALUES
(1, 'Introduction to Algorithms', 'Cormen', 3),
(2, 'Database System Concepts', 'Silberschatz', 2),
(3, 'Artificial Intelligence: A Modern Approach', 'Russell and Norvig', 2);

INSERT INTO members VALUES
(1, 'Rama Alhefdi', 'rama@example.com'),
(2, 'Sara Ahmed', 'sara@example.com');

INSERT INTO loans VALUES
(1, 3, 1, '2026-01-10', NULL),
(2, 2, 2, '2026-01-12', '2026-01-20');

-- Books that are still borrowed
SELECT b.title, m.full_name, l.loan_date
FROM loans l
JOIN books b ON l.book_id = b.book_id
JOIN members m ON l.member_id = m.member_id
WHERE l.return_date IS NULL;

-- How many times each book was borrowed (group by book_id so duplicate titles stay separate)
SELECT b.book_id, b.title, COUNT(l.loan_id) AS times_borrowed
FROM books b
LEFT JOIN loans l ON b.book_id = l.book_id
GROUP BY b.book_id, b.title
ORDER BY b.book_id;
