package com.eduportal.model;

import jakarta.persistence.*;

@Entity
@Table(name = "attendance")
public class Attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_roll", unique = true, nullable = false)
    private String studentRoll;

    @Column(name = "java_att")
    private Integer javaAtt;

    @Column(name = "maths_att")
    private Integer mathsAtt;

    @Column(name = "physics_att")
    private Integer physicsAtt;

    @Column(name = "english_att")
    private Integer englishAtt;

    @Column(name = "ds_att")
    private Integer dsAtt;

    public Attendance() {}

    public Attendance(String studentRoll, Integer javaAtt, Integer mathsAtt, Integer physicsAtt, Integer englishAtt, Integer dsAtt) {
        this.studentRoll = studentRoll;
        this.javaAtt = javaAtt;
        this.mathsAtt = mathsAtt;
        this.physicsAtt = physicsAtt;
        this.englishAtt = englishAtt;
        this.dsAtt = dsAtt;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getStudentRoll() { return studentRoll; }
    public void setStudentRoll(String studentRoll) { this.studentRoll = studentRoll; }

    public Integer getJavaAtt() { return javaAtt; }
    public void setJavaAtt(Integer javaAtt) { this.javaAtt = javaAtt; }

    public Integer getMathsAtt() { return mathsAtt; }
    public void setMathsAtt(Integer mathsAtt) { this.mathsAtt = mathsAtt; }

    public Integer getPhysicsAtt() { return physicsAtt; }
    public void setPhysicsAtt(Integer physicsAtt) { this.physicsAtt = physicsAtt; }

    public Integer getEnglishAtt() { return englishAtt; }
    public void setEnglishAtt(Integer englishAtt) { this.englishAtt = englishAtt; }

    public Integer getDsAtt() { return dsAtt; }
    public void setDsAtt(Integer dsAtt) { this.dsAtt = dsAtt; }
}
