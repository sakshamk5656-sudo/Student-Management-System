package com.eduportal.model;

import jakarta.persistence.*;

@Entity
@Table(name = "marks")
public class Marks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_roll", unique = true, nullable = false)
    private String studentRoll;

    @Column(name = "java_marks")
    private Integer javaMarks;

    @Column(name = "maths_marks")
    private Integer mathsMarks;

    @Column(name = "physics_marks")
    private Integer physicsMarks;

    @Column(name = "english_marks")
    private Integer englishMarks;

    @Column(name = "ds_marks")
    private Integer dsMarks;

    public Marks() {}

    public Marks(String studentRoll, Integer javaMarks, Integer mathsMarks, Integer physicsMarks, Integer englishMarks, Integer dsMarks) {
        this.studentRoll = studentRoll;
        this.javaMarks = javaMarks;
        this.mathsMarks = mathsMarks;
        this.physicsMarks = physicsMarks;
        this.englishMarks = englishMarks;
        this.dsMarks = dsMarks;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getStudentRoll() { return studentRoll; }
    public void setStudentRoll(String studentRoll) { this.studentRoll = studentRoll; }

    public Integer getJavaMarks() { return javaMarks; }
    public void setJavaMarks(Integer javaMarks) { this.javaMarks = javaMarks; }

    public Integer getMathsMarks() { return mathsMarks; }
    public void setMathsMarks(Integer mathsMarks) { this.mathsMarks = mathsMarks; }

    public Integer getPhysicsMarks() { return physicsMarks; }
    public void setPhysicsMarks(Integer physicsMarks) { this.physicsMarks = physicsMarks; }

    public Integer getEnglishMarks() { return englishMarks; }
    public void setEnglishMarks(Integer englishMarks) { this.englishMarks = englishMarks; }

    public Integer getDsMarks() { return dsMarks; }
    public void setDsMarks(Integer dsMarks) { this.dsMarks = dsMarks; }
}
