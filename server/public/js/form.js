function onSubmit() {
    // 获取表单数据
    const name = document.getElementById('name').value.trim();
    const studentId = document.getElementById('studentId').value.trim();
    const email = document.getElementById('email').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const hobby = document.getElementById('hobby').value.trim();

    // 正则表达式验证
    const namePattern = /^[^\s]+$/; // 姓名不能有空格
    const studentIdPattern = /^20[0-2][0-9]{10}$/; // 学号格式
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // 邮箱格式
    const mobilePattern = /^1[3-9][0-9]{9}$/; // 手机号码格式

    let isValid = true;

    if (!namePattern.test(name)) {
        alert('姓名格式不正确');
        isValid = false;
    }

    if (!studentIdPattern.test(studentId)) {
        alert('学号格式不正确');
        isValid = false;
    }

    if (!emailPattern.test(email)) {
        alert('邮箱格式不正确');
        isValid = false;
    }

    if (!mobilePattern.test(mobile)) {
        alert('手机号码格式不正确');
        isValid = false;
    }

    if (isValid) {
        // 发送请求到后端 API
        fetch('/items', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                studentId: studentId,
                email: email,
                mobile: mobile,
                hobby: hobby
            })
        })
        .then(response => {
            if (response.ok) {
                return response.json().then(data => {
                    alert('提交成功');
                });
            } else {
                return response.json().then(data => {
                    alert('提交失败: ' + data.message);
                });
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('提交失败: 服务器错误');
        });
    }
}