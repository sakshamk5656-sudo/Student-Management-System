package com.eduportal.controller;

import com.eduportal.model.Attendance;
import com.eduportal.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @GetMapping
    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }

    @GetMapping("/{roll}")
    public ResponseEntity<Attendance> getAttendance(@PathVariable String roll) {
        Optional<Attendance> attendance = attendanceRepository.findByStudentRoll(roll);
        return attendance.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/{roll}")
    public ResponseEntity<Attendance> updateAttendance(@PathVariable String roll, @RequestBody Attendance updateData) {
        Optional<Attendance> opt = attendanceRepository.findByStudentRoll(roll);
        if (opt.isPresent()) {
            Attendance existing = opt.get();
            existing.setJavaAtt(updateData.getJavaAtt());
            existing.setMathsAtt(updateData.getMathsAtt());
            existing.setPhysicsAtt(updateData.getPhysicsAtt());
            existing.setEnglishAtt(updateData.getEnglishAtt());
            existing.setDsAtt(updateData.getDsAtt());
            return ResponseEntity.ok(attendanceRepository.save(existing));
        } else {
            updateData.setStudentRoll(roll);
            return ResponseEntity.ok(attendanceRepository.save(updateData));
        }
    }
}
