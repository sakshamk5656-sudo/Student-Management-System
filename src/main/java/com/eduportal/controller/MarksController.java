package com.eduportal.controller;

import com.eduportal.model.Marks;
import com.eduportal.repository.MarksRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/marks")
public class MarksController {

    @Autowired
    private MarksRepository marksRepository;

    @GetMapping
    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    @GetMapping("/{roll}")
    public ResponseEntity<Marks> getMarks(@PathVariable String roll) {
        Optional<Marks> marks = marksRepository.findByStudentRoll(roll);
        return marks.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/{roll}")
    public ResponseEntity<Marks> updateMarks(@PathVariable String roll, @RequestBody Marks updateData) {
        Optional<Marks> opt = marksRepository.findByStudentRoll(roll);
        if (opt.isPresent()) {
            Marks existing = opt.get();
            existing.setJavaMarks(updateData.getJavaMarks());
            existing.setMathsMarks(updateData.getMathsMarks());
            existing.setPhysicsMarks(updateData.getPhysicsMarks());
            existing.setEnglishMarks(updateData.getEnglishMarks());
            existing.setDsMarks(updateData.getDsMarks());
            return ResponseEntity.ok(marksRepository.save(existing));
        } else {
            updateData.setStudentRoll(roll);
            return ResponseEntity.ok(marksRepository.save(updateData));
        }
    }
}
