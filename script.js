// Array to store all projects
let projects = [];

// Load projects from browser storage when page loads
window.addEventListener('load', function() {
    const savedProjects = localStorage.getItem('studentProjects');
    if (savedProjects) {
        projects = JSON.parse(savedProjects);
        displayProjects();
        updateFilterDropdown();
    }
});

// Save projects to browser storage
function saveProjects() {
    localStorage.setItem('studentProjects', JSON.stringify(projects));
}

// Add a new project
function addProject() {
    // Get values from input fields
    const studentName = document.getElementById('studentName').value.trim();
    const title = document.getElementById('projectTitle').value.trim();
    const description = document.getElementById('projectDescription').value.trim();
    const link = document.getElementById('projectLink').value.trim();
    const tags = document.getElementById('projectTags').value.trim();
    const year = document.getElementById('projectYear').value.trim();
    
    // Check if required fields are filled
    if (!studentName || !title) {
        alert('Please enter student name and project title!');
        return;
    }
    
    // Create project object
    const project = {
        id: Date.now(),
        studentName: studentName,
        title: title,
        description: description,
        link: link,
        tags: tags ? tags.split(',').map(t => t.trim()) : [],
        year: year
    };
    
    // Add to projects array
    projects.push(project);
    
    // Save to storage
    saveProjects();
    
    // Clear form
    document.getElementById('studentName').value = '';
    document.getElementById('projectTitle').value = '';
    document.getElementById('projectDescription').value = '';
    document.getElementById('projectLink').value = '';
    document.getElementById('projectTags').value = '';
    document.getElementById('projectYear').value = '';
    
    // Update display
    displayProjects();
    updateFilterDropdown();
    
    alert('Project added successfully!');
}

// Display all projects
function displayProjects(filterTag = '') {
    const projectsList = document.getElementById('projectsList');
    const controlSection = document.getElementById('controlSection');
    
    // Show controls if there are projects
    if (projects.length > 0) {
        controlSection.style.display = 'block';
    } else {
        controlSection.style.display = 'none';
    }
    
    // Filter projects if tag is selected
    let displayedProjects = projects;
    if (filterTag) {
        displayedProjects = projects.filter(p => 
            p.tags.some(tag => tag.toLowerCase().includes(filterTag.toLowerCase()))
        );
    }
    
    // Check if no projects
    if (displayedProjects.length === 0) {
        if (projects.length === 0) {
            projectsList.innerHTML = `
                <div class="card">
                    <div class="empty-state">
                        <h3>No projects yet!</h3>
                        <p>Add your first project above to get started.</p>
                    </div>
                </div>
            `;
        } else {
            projectsList.innerHTML = `
                <div class="card">
                    <div class="empty-state">
                        <h3>No projects match this filter</h3>
                        <p>Try selecting a different tag.</p>
                    </div>
                </div>
            `;
        }
        return;
    }
    
    // Display projects
    let html = '';
    displayedProjects.forEach(project => {
        html += `
            <div class="project-card">
                <div class="project-header">
                    <div class="project-info">
                        <div class="project-student">${project.studentName}</div>
                        <h3>${project.title}</h3>
                        <div class="project-year">${project.year || 'Year not specified'}</div>
                    </div>
                    <button class="btn-danger" onclick="deleteProject(${project.id})">Delete</button>
                </div>
                ${project.description ? `<p class="project-description">${project.description}</p>` : ''}
                ${project.link ? `<a href="${project.link}" target="_blank" class="project-link">View Project →</a>` : ''}
                ${project.tags.length > 0 ? `
                    <div class="project-tags">
                        ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    });
    
    projectsList.innerHTML = html;
}

// Delete a project
function deleteProject(id) {
    if (confirm('Are you sure you want to delete this project?')) {
        projects = projects.filter(p => p.id !== id);
        saveProjects();
        displayProjects();
        updateFilterDropdown();
    }
}

// Update filter dropdown with available tags
function updateFilterDropdown() {
    const filterSelect = document.getElementById('filterTag');
    const currentValue = filterSelect.value;
    
    // Get all unique tags
    const allTags = new Set();
    projects.forEach(p => {
        p.tags.forEach(tag => allTags.add(tag));
    });
    
    // Update dropdown
    filterSelect.innerHTML = `<option value="">All Projects (${projects.length})</option>`;
    Array.from(allTags).sort().forEach(tag => {
        const count = projects.filter(p => p.tags.includes(tag)).length;
        const option = document.createElement('option');
        option.value = tag;
        option.textContent = `${tag} (${count})`;
        filterSelect.appendChild(option);
    });
    
    filterSelect.value = currentValue;
}

// Filter projects by selected tag
function filterProjects() {
    const filterTag = document.getElementById('filterTag').value;
    displayProjects(filterTag);
}

// Generate a text report
function generateReport() {
    if (projects.length === 0) {
        alert('No projects to generate report!');
        return;
    }
    
    let report = 'PORTFOLIO SUMMARY REPORT\n';
    report += '========================\n\n';
    report += `Total Projects: ${projects.length}\n\n`;
    report += '========================\n';
    report += 'PROJECT LISTINGS:\n';
    report += '========================\n\n';
    
    projects.forEach((project, index) => {
        report += `${index + 1}. ${project.title}\n`;
        report += `   Student: ${project.studentName}\n`;
        report += `   Year: ${project.year || 'Not specified'}\n`;
        report += `   Tags: ${project.tags.join(', ') || 'None'}\n`;
        if (project.description) {
            report += `   Description: ${project.description}\n`;
        }
        if (project.link) {
            report += `   Link: ${project.link}\n`;
        }
        report += '\n';
    });
    
    // Download as text file
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio_report.txt';
    a.click();
    URL.revokeObjectURL(url);
    
    alert('Report generated and downloaded!');
}

// Export projects as CSV
function exportCSV() {
    if (projects.length === 0) {
        alert('No projects to export!');
        return;
    }
    
    // Create CSV header
    let csv = 'Student,Title,Description,Link,Tags,Year\n';
    
    // Add each project
    projects.forEach(project => {
        csv += `"${project.studentName}",`;
        csv += `"${project.title}",`;
        csv += `"${project.description || ''}",`;
        csv += `"${project.link || ''}",`;
        csv += `"${project.tags.join('; ')}",`;
        csv += `"${project.year || ''}"\n`;
    });
    
    // Download as CSV file
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio_list.csv';
    a.click();
    URL.revokeObjectURL(url);
    
    alert('CSV exported and downloaded!');
}