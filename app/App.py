import argparse
import requests
from sys import exit

def parse_arguments():
    parser = argparse.ArgumentParser(description="Student Information Management CLI")
    
    group = parser.add_mutually_exclusive_group()
    group.add_argument('-a', '--add', action='store_true', help='Add a new item')
    group.add_argument('-d', '--delete', type=int, help='Delete an item by ID')
    group.add_argument('-u', '--update', type=int, help='Update an item by ID')
    group.add_argument('-l', '--list', choices=['ascend', 'descend'], default='descend', help='List items in order (default: descend)')
    
    parser.add_argument('-n', '--name', help='Name of the student')
    parser.add_argument('-i', '--id', type=int, help='ID of the student')
    parser.add_argument('-m', '--mobile', help='Mobile number of the student')
    parser.add_argument('-b', '--hobby', help='Hobby of the student')
    
    return parser.parse_args()

def add_item(args):
    if not all([args.name, args.id, args.mobile, args.hobby]):
        print("Error: All fields (-n, -i, -m, -b) are required for adding an item.")
        exit(1)
    
    data = {
        'name': args.name,
        'studentId': args.id,
        'mobile': args.mobile,
        'hobby': args.hobby
    }
    
    response = requests.post('http://localhost:3000/items', json=data)
    if response.status_code == 201:
        print("Item added successfully.")
    else:
        print(f"Failed to add item. Status code: {response.status_code}")

def delete_item(item_id):
    response = requests.delete(f'http://localhost:3000/item/{item_id}')
    if response.status_code == 200:
        print("Item deleted successfully.")
    else:
        print(f"Failed to delete item. Status code: {response.status_code}")

def update_item(args):
    if not any([args.name, args.id, args.mobile, args.hobby]):
        print("Error: At least one field (-n, -i, -m, -b) is required for updating an item.")
        exit(1)
    
    data = {}
    if args.name:
        data['name'] = args.name
    if args.id:
        data['studentId'] = args.id
    if args.mobile:
        data['mobile'] = args.mobile
    if args.hobby:
        data['hobby'] = args.hobby
    
    response = requests.put(f'http://localhost:3000/item/{args.update}', json=data)
    if response.status_code == 200:
        print("Item updated successfully.")
    else:
        print(f"Failed to update item. Status code: {response.status_code}")

def list_items(order):
    response = requests.get(f'http://localhost:3000/items?order={order}')
    if response.status_code == 200:
        items = response.json()
        for item in items:
            print(item)
    else:
        print(f"Failed to list items. Status code: {response.status_code}")

def main():
    args = parse_arguments()
    
    if args.add:
        add_item(args)
    elif args.delete:
        delete_item(args.delete)
    elif args.update:
        update_item(args)
    else:
        list_items(args.list)

if __name__ == '__main__':
    main()