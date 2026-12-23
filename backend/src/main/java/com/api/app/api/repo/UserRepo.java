package com.api.app.api.repo;

import com.api.app.api.models.Users;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepo  extends JpaRepository<Users,Long> {
}
