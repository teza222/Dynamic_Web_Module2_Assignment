async function fetchEmployees() {
  const demoDiv = document.getElementById('demo');
  const leftDiv = document.getElementById('top');

  try {
    var response;
    var data;
    var employees;

// check if there is data in local storage, if not fetch from json file and save to local storage
    if (!localStorage.getItem('employees')) {
      employees = await fetchEmployeeData();
    } else {
      // Load employee data from local storage
      employees = loadFromLocalStorage();
      console.log('Data found in local storage, loading from there.');
    }

    // Create a unordered list to display employee information
    const ul = document.createElement('ul');
    employees.forEach(employee => {
      const li = document.createElement('li');
      // Format the employee information
      li.innerHTML = `
                        <card class="employee-card">
                        <div class="employee-name">${employee.firstName} ${employee.lastName}</div>
                        <div class="employee-details">
                            Age: ${employee.age} | 
                            Department: ${employee.department} | 
                            Salary: $${employee.salary.toLocaleString()}
                        </div>
                        <button id="delete-btn"">Delete</button>
                        </card>
                    `;

      ul.appendChild(li);
    });

    demoDiv.innerHTML = '';
    demoDiv.appendChild(ul);

    // Button to delete an employee by ID on click
    const deleteButtons = document.querySelectorAll('#delete-btn');
    deleteButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        employees.splice(index, 1);
        saveToLocalStorage(employees);
        location.reload();
      });
    });


    // Log the full names of employees to the console using map()
    const fullname = employees.map(emp => `${emp.firstName} ${emp.lastName}`).join(', ');
    console.log('Employee Full Names:', fullname);

    // Calculate and display the total salary of all employees using reduce()
    const totalSalary = employees.reduce((total, emp) => total + emp.salary, 0);
    var displaySalary = document.createElement('p');
    displaySalary.id = 'total-salary';
    displaySalary.innerHTML = `Total Salary <br> $${totalSalary.toLocaleString()}`;
    leftDiv.appendChild(displaySalary);

    //search box to filter employees by name in real time
    const searchBox = document.createElement('input');
    searchBox.type = 'text';
    searchBox.placeholder = 'Search by name...';
    searchBox.id = 'search-box';
    leftDiv.appendChild(searchBox);

    searchBox.addEventListener('input', () => {
      const query = searchBox.value.toLowerCase();
      const filteredEmployees = employees.filter(emp =>
        `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(query)
      );
      // Clear the current list and display the filtered results
      ul.innerHTML = '';
      filteredEmployees.forEach(employee => {
        const li = document.createElement('li');
        li.innerHTML = `
                        <card class="employee-card">
                        <div class="employee-name">${employee.firstName} ${employee.lastName}</div>
                        <div class="employee-details">
                            Age: ${employee.age} | 
                            Department: ${employee.department} | 
                            Salary: $${employee.salary.toLocaleString()}
                        </div>
                        <button id="delete-btn"">Delete</button>
                        </card>
                    `;
        ul.appendChild(li);
      });
    });

    // Use filter() to find and display employees earning than $55,000
    const highEarners = employees.filter(emp => emp.salary > 55000);
    highEarners.forEach(emp => {
      console.log(`${emp.firstName} ${emp.lastName}`);
    });

    //button to load load data from JSON
    const loadButton = document.createElement('button');
    loadButton.id = 'load-btn';
    loadButton.innerHTML = 'Load Data from JSON';
    leftDiv.appendChild(loadButton);

    loadButton.addEventListener('click', async () => {
          await fetchEmployeeData();
      location.reload();
    });

  } catch (error) {
    console.error('Fetch error:', error);
  }

  // Clear local storage button
  const clearButton = document.createElement('button');
  clearButton.id = 'clear-btn';
  clearButton.innerHTML = 'Clear Local Storage';
  leftDiv.appendChild(clearButton);

  clearButton.addEventListener('click', () => {
    localStorage.removeItem('employees');
    console.log('Local storage cleared');
    location.reload();
  });
}

fetchEmployees();

// Function to fetch employee data from a JSON file
async function fetchEmployeeData() {
  try {
    // Fetch the data from employees.json
      const response = await fetch('employees.json');

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      console.log('No data in local storage, fetching from JSON file.');
      let employees = data.employees;

      //show if there are no employees found   
      if (!employees || employees.length === 0) {
        const demoDiv = document.getElementById('demo');
        demoDiv.innerHTML = '<p class="error-message">No employees found.</p>';
        return [];
      }
      // sort employees by age in ascending order
      employees.sort((a, b) => a.age - b.age);

      // Save the employee data to local storage
      saveToLocalStorage(employees);
      return employees;
    } catch (error) {
      console.error('Fetch error:', error);
      return [];
    }
  }

//Saving to local storage
function saveToLocalStorage(employees) {
  // Store
  try {
    localStorage.setItem('employees', JSON.stringify(employees));
    console.log('Data saved successfully');
  } catch (error) {
    console.error('Storage failed:', error);
  }
}

//Loading from local storage
function loadFromLocalStorage() {
  // Retrieve
  try {
    const stored = localStorage.getItem('employees');
    if (stored) {
      const parsedEmployees = JSON.parse(stored);
      console.log(parsedEmployees);
      return parsedEmployees;
    } else {
      console.log('No data found');
    }
  } catch (error) {
    console.error('Failed to parse stored data:', error);
  }
  return [];

}