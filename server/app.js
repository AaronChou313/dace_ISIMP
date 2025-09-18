/**
 * 初始配置
 */ 
const express = require('express'); // 导入Express框架
const cors = require('cors');       // 导入CORS中间件
const app = express();              // 创建Express实例
app.use(cors());                    // 使用CORS中间件
app.use(express.json());            // 使用JSON解析中间件
app.use(express.static(__dirname + '/public'));
app.set('view engine', 'ejs');      // 设置模板引擎为EJS
app.set('views', __dirname + '/views'); // 设置视图目录

const connection = require('./db'); // 引入数据库连接

/**
 * 路由设置
 */
// 首页
app.get('/', (req, res) => {
  res.render('home', {});
});

// 列表页
app.get('/list', (req, res) => {
  res.render('list', {});
});

// 表单页
app.get('/form', (req, res) => {
  res.render('form', {});
});

// 关于页
app.get('/about', (req, res) => {
  res.render('about', {});
});

// 详情页
app.get('/detail', (req, res) => {
  res.render('detail', {});
});

/**
 * API接口
 */
// 新增记录
app.post('/items', (req, res) => {
  const { name, studentId, email, mobile, hobby } = req.body;

  // 检查 studentId 是否已经存在
  connection.query(
    'SELECT * FROM dace WHERE studentId = ?',
    [studentId],
    (err, results) => {
      if (err) {
        return res.status(500).send({ message: '数据库错误', error: err });
      }
      if (results.length > 0) {
        return res.status(400).send({ message: 'studentId 已经存在' });
      }

      // 插入新记录
      connection.query(
        'INSERT INTO dace (name, studentId, email, mobile, hobby) VALUES (?, ?, ?, ?, ?)',
        [name, studentId, email, mobile, hobby],
        (err, result) => {
          if (err) {
            return res.status(500).send({ message: '数据库错误', error: err });
          }
          res.status(201).send({ message: '记录添加成功', studentId });
        }
      );
    }
  );
});

// 获取所有记录
app.get('/items', (req, res) => {
  connection.query('SELECT * FROM dace', (err, results) => {
    if (err) {
      return res.status(500).send({ message: '数据库错误', error: err });
    }
    res.send(results);
  });
});

// 删除所有记录
app.delete('/items', (req, res) => {
  connection.query('DELETE FROM dace', (err, result) => {
    if (err) {
      return res.status(500).send({ message: '数据库错误', error: err });
    }
    res.send({ message: '所有记录已删除' });
  });
});

// 获取单个记录
app.get('/item/:studentId', (req, res) => {
  const { studentId } = req.params;
  connection.query(
    'SELECT * FROM dace WHERE studentId = ?',
    [studentId],
    (err, results) => {
      if (err) {
        return res.status(500).send({ message: '数据库错误', error: err });
      }
      if (results.length === 0) {
        return res.status(404).send({ message: '记录不存在' });
      }
      res.send(results[0]);
    }
  );
});

// 更新记录
app.put('/item/:studentId', (req, res) => {
  const { studentId } = req.params;
  const { name, email, mobile, hobby } = req.body;

  connection.query(
    'UPDATE dace SET name = ?, email = ?, mobile = ?, hobby = ? WHERE studentId = ?',
    [name, email, mobile, hobby, studentId],
    (err, result) => {
      if (err) {
        return res.status(500).send({ message: '数据库错误', error: err });
      }
      if (result.affectedRows === 0) {
        return res.status(404).send({ message: '记录不存在' });
      }
      res.send({ message: '记录更新成功' });
    }
  );
});

// 删除记录
app.delete('/item/:studentId', (req, res) => {
  const { studentId } = req.params;
  connection.query(
    'DELETE FROM dace WHERE studentId = ?',
    [studentId],
    (err, result) => {
      if (err) {
        return res.status(500).send({ message: '数据库错误', error: err });
      }
      if (result.affectedRows === 0) {
        return res.status(404).send({ message: '记录不存在' });
      }
      res.send({ message: '记录已删除' });
    }
  );
});

/**
 * 启动服务器
 */
app.listen(3000, () => console.log('Server is running on http://localhost:3000'));