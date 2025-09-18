var initialStudentId;

document.addEventListener('DOMContentLoaded', function() {
    // 从 URL 中提取 studentId 参数
    const urlParams = new URLSearchParams(window.location.search);
    initialStudentId = urlParams.get('studentId');

    if (initialStudentId) {
        getRecord(initialStudentId);
    } else {
        alert('未找到有效的 studentId');
    }
});

function getRecord(studentId) {
    fetch(`/item/${studentId}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Record not found');
            }
            return response.json();
        })
        .then(data => {
            document.getElementById('name').value = data.name;
            document.getElementById('studentId').value = data.studentId;
            document.getElementById('email').value = data.email;
            document.getElementById('mobile').value = data.mobile;
            document.getElementById('hobby').value = data.hobby;
        })
        .catch(error => {
            alert('记录不存在');
        });
}

function updateItem() {
    const name = document.getElementById('name').value;
    const newStudentId = document.getElementById('studentId').value;
    const oldStudentId = initialStudentId;
    const email = document.getElementById('email').value;
    const mobile = document.getElementById('mobile').value;
    const hobby = document.getElementById('hobby').value;

    if (oldStudentId !== newStudentId) {
        // 学号改变，检查新学号是否存在
        fetch(`/item/${newStudentId}`)
            .then(response => {
                if (response.status === 404) {
                    // 新学号不存在，可以插入新记录并删除原来的记录
                    fetch(`/item/${oldStudentId}`, {
                        method: 'DELETE'
                    })
                    .then(deleteResponse => {
                        if (!deleteResponse.ok) {
                            throw new Error('Error deleting record');
                        }
                        return fetch(`/items`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({ name, studentId: newStudentId, email, mobile, hobby })
                        });
                    })
                    .then(postResponse => {
                        if (!postResponse.ok) {
                            throw new Error('Error adding new record');
                        }
                        alert('记录修改成功');
                    })
                    .catch(error => {
                        alert('Error updating record: ' + error.message);
                    });
                } else {
                    alert('该学号已存在！修改失败');
                }
            })
            .catch(error => {
                alert('Error checking studentId: ' + error.message);
            });
    } else {
        // 学号未改变，更新记录
        fetch(`/item/${oldStudentId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, mobile, hobby })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Error updating record');
            }
            alert('记录更新成功');
        })
        .catch(error => {
            alert('Error updating record: ' + error.message);
        });
    }
}