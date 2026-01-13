import { Component } from 'react';

import AppInfo from '../app-info/app-info';
import SearchPanel from '../search-penal/search-penal';
import AppFilter from '../app-filter/app-filter';
import EmployeesList from '../employees-list/employees-list';
import EmployeesAddForm from '../employees-add-form/employees-add-form';

import './app.css';

class App extends Component {
    constructor(props) {
        super(props)
        this.state = {
            data: [
                { name: 'John C.', salary: 800, increase: false, rise: false, id: 1 },
                { name: 'Alex M.', salary: 3000, increase: false, rise: false, id: 2 },
                { name: 'Carl W.', salary: 5000, increase: false, rise: false, id: 3 }
            ],
            term: '',
            filterWord: ''
        }
        this.maxId = 4
    }

    onDeleteValue = (id) => {
        this.setState(({ data }) => {
            return {
                data: data.filter(item => item.id !== id)
            }
        })
    }

    onAddValue = (name, salary) => {
        const newItem = {
            name,
            salary,
            increase: false,
            rise: false,
            id: this.maxId++
        }
        this.setState(({ data }) => {
            const newArr = [...data, newItem];
            return {
                data: newArr
            }
        });
    }

    onToggleProp = (id, prop) => {
        this.setState(({ data }) => ({
            data: data.map(item => {
                if (item.id === id) {
                    return { ...item, [prop]: !item[prop] }
                }
                return item;
            })
        }))
    }


    searchAndFilterEmp = (items, term, filterWord) => {
        let result = [];

        switch (filterWord) {
            case 'На підвищення':
                result = items.filter(item => item.increase);
                break;

            case 'З/П більше 1000$':
                result = items.filter(item => item.salary >= 1000);
                break;

            case 'Всі співробітники':
            default:
                result = items;
        }

        if (term) {
            result = result.filter(item =>
                item.name.toLowerCase().includes(term.toLowerCase())
            );
        }

        return result;

    }

    onUpdateSearch = (term) => {
        this.setState({ term })
    }


    onUpdateFilter = (filterWord) => {
        this.setState({ filterWord })
    }

    render() {
        const { data, term, filterWord } = this.state;
        const employees = this.state.data.length;
        const increasedEmployees = this.state.data.filter(item => item.increase).length;
        const visibleData = this.searchAndFilterEmp(data, term, filterWord);

        return (
            <div className='app'>
                <AppInfo
                    employees={employees}
                    increasedEmployees={increasedEmployees} />

                <div className="search-panel">
                    <SearchPanel onUpdateSearch={this.onUpdateSearch} />
                    <AppFilter onUpdateFilter={this.onUpdateFilter} />
                </div>

                <EmployeesList
                    data={visibleData}
                    onDelete={this.onDeleteValue}
                    onToggleProp={this.onToggleProp} />
                <EmployeesAddForm
                    onAddValue={this.onAddValue} />
            </div>
        )
    }
}

export default App;