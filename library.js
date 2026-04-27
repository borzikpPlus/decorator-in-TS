const sql = require('mssql');

const config = {
    user: 'sa',
    password: '12345',
    server: 'localhost',
    database: 'Library',
    options: {
        trustServerCertificate: true
    }
};

async function getBooksCountByAuthor(authorId) {
    const pool = await sql.connect(config);
    const res = await pool.request()
        .input('AuthorId', sql.Int, authorId)
        .query('SELECT COUNT(*) AS cnt FROM Books WHERE AuthorId = @AuthorId');
    return res.recordset[0].cnt;
}

async function getCopiesCountByBook(bookId) {
    const pool = await sql.connect(config);
    const res = await pool.request()
        .input('BookId', sql.Int, bookId)
        .query('SELECT COUNT(*) AS cnt FROM Exemplars WHERE BookId = @BookId');
    return res.recordset[0].cnt;
}

async function getBooksOnHandByTeacher(teacherId) {
    const pool = await sql.connect(config);
    const res = await pool.request()
        .input('TeacherId', sql.Int, teacherId)
        .query('SELECT COUNT(*) AS cnt FROM Issues WHERE TeacherId = @TeacherId AND ReturnDate IS NULL');
    return res.recordset[0].cnt;
}

async function getFirstIssueDate(bookId) {
    const pool = await sql.connect(config);
    const res = await pool.request()
        .input('BookId', sql.Int, bookId)
        .query('SELECT MIN(i.IssueDate) AS firstDate FROM Issues i JOIN Exemplars e ON i.ExemplarId = e.ExemplarId WHERE e.BookId = @BookId');
    return res.recordset[0].firstDate;
}

async function getMostPopularAuthor() {
    const pool = await sql.connect(config);
    const res = await pool.request().query('SELECT TOP 1 b.AuthorId FROM Issues i JOIN Exemplars e ON i.ExemplarId = e.ExemplarId JOIN Books b ON e.BookId = b.BookId GROUP BY b.AuthorId ORDER BY COUNT(*) DESC');
    return res.recordset[0].AuthorId;
}

async function main() {
    const r1 = await getBooksCountByAuthor(1);
    console.log('Книг у автора 1:', r1);

    const r2 = await getCopiesCountByBook(1);
    console.log('Экземпляров книги 1:', r2);

    const r3 = await getBooksOnHandByTeacher(1);
    console.log('На руках у преподавателя 1:', r3);

    const r4 = await getFirstIssueDate(1);
    console.log('Первая выдача книги 1:', r4);

    const r5 = await getMostPopularAuthor();
    console.log('Самый популярный автор:', r5);

    await sql.close();
}

main();
