package com.eduportal.repository;

import com.eduportal.model.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    Optional<Attendance> findByStudentRoll(String studentRoll);
    void deleteByStudentRoll(String studentRoll);
}
