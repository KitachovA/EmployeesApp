import './app-info.css'

const AppInfo = (props) => {

    const { employees, increasedEmployees } = props;

    return (
        <div className="app-info">
            <h1>Облік співробітників в компаніїї N</h1>
            <h2>Загальна кількість співробітників: {employees}</h2>
            <h2>Премію отримають: {increasedEmployees}</h2>
        </div>
    )
}

export default AppInfo