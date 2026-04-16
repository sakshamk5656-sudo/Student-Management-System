package com.eduportal.controller;

import com.eduportal.model.Student;
import com.eduportal.model.Marks;
import com.eduportal.model.Attendance;
import com.eduportal.repository.StudentRepository;
import com.eduportal.repository.MarksRepository;
import com.eduportal.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private MarksRepository marksRepository;

    @Autowired
    private AttendanceRepository attendanceRepository;

    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }
    
    @GetMapping("/{roll}")
    public ResponseEntity<Student> getStudentByRoll(@PathVariable String roll) {
        Optional<Student> opt = studentRepository.findByRollNumber(roll);
        return opt.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Student> createStudent(@RequestBody Student student) {
        Student saved = studentRepository.save(student);
        // Create empty marks and attendance entry for new student
        if(marksRepository.findByStudentRoll(saved.getRollNumber()).isEmpty()){
             marksRepository.save(new Marks(saved.getRollNumber(), 0, 0, 0, 0, 0));
        }
        if(attendanceRepository.findByStudentRoll(saved.getRollNumber()).isEmpty()){
             attendanceRepository.save(new Attendance(saved.getRollNumber(), 0, 0, 0, 0, 0));
        }
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Long id, @RequestBody Student studentDetails) {
        Optional<Student> opt = studentRepository.findById(id);
        if (opt.isPresent()) {
            Student existing = opt.get();
            existing.setName(studentDetails.getName());
            existing.setAge(studentDetails.getAge());
            existing.setCourse(studentDetails.getCourse());
            existing.setEmail(studentDetails.getEmail());
            existing.setBatch(studentDetails.getBatch());
            if (studentDetails.getPassword() != null && !studentDetails.getPassword().isEmpty()) {
                 existing.setPassword(studentDetails.getPassword());
            }
            return ResponseEntity.ok(studentRepository.save(existing));
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteStudent(@PathVariable Long id) {
        Optional<Student> opt = studentRepository.findById(id);
        if (opt.isPresent()) {
            String roll = opt.get().getRollNumber();
            marksRepository.deleteByStudentRoll(roll);
            attendanceRepository.deleteByStudentRoll(roll);
            studentRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
