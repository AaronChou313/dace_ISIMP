document.addEventListener('DOMContentLoaded', function() {
    fetch('/items')
        .then(response => response.json())
        .then(data => {
            const tableBody = document.querySelector('#itemTable tbody');
            data.forEach(item => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${item.name}</td>
                    <td>${item.studentId}</td>
                    <td>${item.email}</td>
                    <td>${item.mobile}</td>
                    <td>${item.hobby}</td>
                    <td><button class="edit" onclick="editItem('${item.studentId}')">修改</button></td>
                    <td><button onclick="deleteItem('${item.studentId}')">删除</button></td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error('Error fetching items:', error));
});

function editItem(studentId) {
    // 跳转到 detail 页面并传递 studentId 参数
    window.location.href = `/detail?studentId=${studentId}`;
}

function deleteItem(studentId) {
    // 实现删除功能
    if (confirm('确定要删除此记录吗？')) {
        fetch(`/item/${studentId}`, { method: 'DELETE' })
            .then(response => response.json())
            .then(data => {
                alert(data.message);
                location.reload();
            })
            .catch(error => console.error('Error deleting item:', error));
    }
}