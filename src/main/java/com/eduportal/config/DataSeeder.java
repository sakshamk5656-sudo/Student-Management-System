package com.eduportal.config;

import com.eduportal.model.User;
import com.eduportal.model.Student;
import com.eduportal.model.Marks;
import com.eduportal.model.Attendance;
import com.eduportal.model.Announcement;
import com.eduportal.repository.UserRepository;
import com.eduportal.repository.StudentRepository;
import com.eduportal.repository.MarksRepository;
import com.eduportal.repository.AttendanceRepository;
import com.eduportal.repository.AnnouncementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private MarksRepository marksRepository;

    @Autowired
    private AttendanceRepository attendanceRepository;
    
    @Autowired
    private AnnouncementRepository announcementRepository;

    @Override
    public void run(String... args) throws Exception {

        // Insert Teacher
        if (userRepository.findByUsername("teacher").isEmpty()) {
            userRepository.save(new User("teacher", "teach123", "TEACHER"));
        }

        // Insert Students
        if (studentRepository.findByRollNumber("S25CSEU0638").isEmpty()) {
            studentRepository.save(new Student("S25CSEU0638", "Saksham Kapoor", 20, "B.Tech CSE", "saksham@edu.com", "2025", "saksham"));
            marksRepository.save(new Marks("S25CSEU0638", 85, 90, 88, 75, 92));
            attendanceRepository.save(new Attendance("S25CSEU0638", 80, 90, 85, 76, 95));
        }

        if (studentRepository.findByRollNumber("S25CSEU0637").isEmpty()) {
            studentRepository.save(new Student("S25CSEU0637", "Ryansh Bhardwaj", 21, "B.Tech CSE", "ryansh@edu.com", "2025", "ryansh"));
            marksRepository.save(new Marks("S25CSEU0637", 78, 85, 82, 80, 88));
            attendanceRepository.save(new Attendance("S25CSEU0637", 74, 85, 80, 82, 88));
        }

        if (studentRepository.findByRollNumber("S25CSEU0636").isEmpty()) {
            studentRepository.save(new Student("S25CSEU0636", "Jyotsna Gautam", 20, "B.Tech CSE", "jyotsna@edu.com", "2025", "jyotsna"));
            marksRepository.save(new Marks("S25CSEU0636", 92, 95, 91, 88, 96));
            attendanceRepository.save(new Attendance("S25CSEU0636", 95, 92, 90, 88, 98));
        }

        if(announcementRepository.count() == 0){
             announcementRepository.save(new Announcement("Welcome to EduPortal", "Welcome to the new Student Management System. Check your marks and attendance regularly.", "info", LocalDateTime.now()));
        }

    }
}
