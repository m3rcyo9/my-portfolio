#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

int main() {
    // Vectors to store project information (not limited)
    vector<string> titles;
    vector<string> descriptions;
    vector<string> links;
    vector<string> tags;
    vector<string> studentNames;
    vector <string> years;

    int menuChoice;

    //
    cout << "===================================================\n";
    cout << " \tONYANGO'S DIGITAL PORTFOLIO MANAGER\n";
    cout << "===================================================\n";

    // Main program loop
    while (true) {
        // Display menu
        cout << "\n ==== PROJECT MENU ====\n";
        cout << "1. Add New Project\n";
        cout << "2. View All Projects\n";
        cout << "3. Search Projects by Tag\n";
        cout << "4. Generate Summary Report\n";
        cout << "5. Export to CSV\n";
        cout << "6. Exit the Program\n";
        cout << "Choose an option: ";
        cin >> menuChoice;
        cin.ignore(); // Clear the enter key

        // Option 1: Add a new project
        if (menuChoice == 1) {
            string newTitle, newDescription, newLink, newTags, newStudent, newYear;

            cout << "\n=-=- ADD NEW PROJECT =-=-\n";

            cout << "Student Name: ";
            getline(cin, newStudent);

            cout << "Project Title: ";
            getline(cin, newTitle);

            cout << "Description: ";
            getline(cin, newDescription);

            cout << "Link: ";
            getline(cin, newLink);

            cout << "Tags (e.g. C++, Web): ";
            getline(cin, newTags);

            cout << "Enter year of completion (e.g. 2024): ";
            getline(cin, newYear);

            // Add to vectors
            studentNames.push_back(newStudent);
            titles.push_back(newTitle);
            descriptions.push_back(newDescription);
            links.push_back(newLink);
            tags.push_back(newTags);
            years.push_back(newYear);

            cout << "\nYour project has successfully been added!\n";
        }

        // Option 2: View all projects
        else if (menuChoice == 2) {
            int totalProjects = titles.size();

            if (totalProjects == 0) {
                cout << "\nNo projects yet!\n";
            }
            else {
                cout << "\n=================================\n";
                cout << "ALL PROJECTS (" << totalProjects << ")\n";
                cout << "=================================\n";

                for (int i = 0; i < totalProjects; i++) {
                    cout << "\nProject " << (i + 1) << ":\n";
                    cout << "Student: " << studentNames[i] << "\n";
                    cout << "Title: " << titles[i] << "\n";
                    cout << "Description: " << descriptions[i] << "\n";
                    cout << "Link: " << links[i] << "\n";
                    cout << "Tags: " << tags[i] << "\n";
                    cout << "Year: " << years[i] << "\n";
                }
            }
        }

        // Option 3: Search by tag
        else if (menuChoice == 3) {
            int totalProjects = titles.size();

            if (totalProjects == 0) {
                cout << "\nNo projects to search!\n";
            }
            else {
                string searchWord;
                cout << "\nEnter tag to find: ";
                getline(cin, searchWord);

                int found = 0;
                cout << "\n=== SEARCH RESULTS ===\n";

                for (int i = 0; i < totalProjects; i++) {
                    // Check if searchWord is in the tags
                    if (tags[i].find(searchWord) != string::npos) {
                        found = found + 1;
                        cout << "\nProject " << found << ":\n";
                        cout << "Student: " << studentNames[i] << "\n";
                        cout << "Title: " << titles[i] << "\n";
                        cout << "Description: " << descriptions[i] << "\n";
                        cout << "Link: " << links[i] << "\n";
                        cout << "Tags: " << tags[i] << "\n";
                        cout << "Year: " << years[i] << "\n";
                    }
                }

                if (found == 0) {
                    cout << "\nNo projects found with that tag.\n";
                }
                else {
                    cout << "\nFound " << found << " projects!\n";
                }
            }
        }

        // Option 4: Generate Report (Text file)
        else if (menuChoice == 4) {
            int totalProjects = titles.size();

            if (totalProjects == 0) {
                cout << "\nNo projects to save!\n";
            }
            else {
                // Create a text file
                ofstream reportFile;
                reportFile.open("portfolio_report.txt");

                reportFile << "====================================\n";
                reportFile << "  PORTFOLIO SUMMARY REPORT\n";
                reportFile << "====================================\n\n";
                reportFile << "Total Projects: " << totalProjects << "\n\n";
                reportFile << "====================================\n\n";

                for (int i = 0; i < totalProjects; i++) {
                    reportFile << "Project " << (i + 1) << ":\n";
                    reportFile << "Student: " << studentNames[i] << "\n";
                    reportFile << "Title: " << titles[i] << "\n";
                    reportFile << "Description: " << descriptions[i] << "\n";
                    reportFile << "Link: " << links[i] << "\n";
                    reportFile << "Tags: " << tags[i] << "\n";
                    reportFile << "Year: " << years[i] << "\n\n";
                }

                reportFile.close();
                cout << "\nReport saved to: portfolio_report.txt\n";
            }
        }

        // Option 5: Export to CSV
        else if (menuChoice == 5) {
            int totalProjects = titles.size();

            if (totalProjects == 0) {
                cout << "\nNo projects to export!\n";
            }
            else {
                // Create CSV file
                ofstream csvFile;
                csvFile.open("portfolio_list.csv");

                // Write header row
                csvFile << "Student,Title,Description,Link,Tags,Year\n";

                // Write each project
                for (int i = 0; i < totalProjects; i++) {
                    csvFile << "\"" << studentNames[i] << "\",";
                    csvFile << "\"" << titles[i] << "\",";
                    csvFile << "\"" << descriptions[i] << "\",";
                    csvFile << "\"" << links[i] << "\",";
                    csvFile << "\"" << tags[i] << "\",";
                    csvFile << "\"" << years[i] << "\"\n";
                }

                csvFile.close();
                cout << "\nExported to: portfolio_list.csv\n";
            }
        }

        // Option 6: Exit
        else if (menuChoice == 6) {
            cout << "\nThank you for your participation!\n";
            cout << "Until next time!\n";
            break; // Exit the loop
        }


        else {
            cout << "\nInvalid choice! Please try again.\n";
        }
    }

    return 0;
}


