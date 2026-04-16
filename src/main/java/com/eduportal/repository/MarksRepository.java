package com.eduportal.repository;

import com.eduportal.model.Marks;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface MarksRepository extends JpaRepository<Marks, Long> {
    Optional<Marks> findByStudentRoll(String studentRoll);
    void deleteByStudentRoll(String studentRoll);
}
