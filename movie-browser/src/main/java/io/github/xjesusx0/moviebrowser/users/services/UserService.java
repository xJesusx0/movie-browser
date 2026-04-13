package io.github.xjesusx0.moviebrowser.users.services;

import io.github.xjesusx0.moviebrowser.users.dto.PinValidationRequest;
import io.github.xjesusx0.moviebrowser.users.dto.PinValidationResponse;
import io.github.xjesusx0.moviebrowser.users.dto.UserRequest;
import io.github.xjesusx0.moviebrowser.users.dto.UserResponse;
import io.github.xjesusx0.moviebrowser.users.exceptions.UserNotFoundException;
import io.github.xjesusx0.moviebrowser.users.models.User;
import io.github.xjesusx0.moviebrowser.users.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public UserResponse create(UserRequest request) {
        User user = User.builder()
                .username(request.username())
                .email(request.email())
                .pinHash(request.pin() != null && !request.pin().isBlank()
                        ? passwordEncoder.encode(request.pin())
                        : null)
                .build();
        return toResponse(userRepository.save(user));
    }

    public List<UserResponse> findAll() {
        return userRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public UserResponse findById(Integer id) {
        return userRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new UserNotFoundException(id));
    }

    public UserResponse update(Integer id, UserRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException(id));
        user.setUsername(request.username());
        user.setEmail(request.email());
        if (request.pin() != null && !request.pin().isBlank()) {
            user.setPinHash(passwordEncoder.encode(request.pin()));
        }
        return toResponse(userRepository.save(user));
    }

    public void delete(Integer id) {
        if (!userRepository.existsById(id)) {
            throw new UserNotFoundException(id);
        }
        userRepository.deleteById(id);
    }

    public PinValidationResponse validatePin(PinValidationRequest request) {
        Integer userId = Integer.parseInt(request.userId());
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException(userId));

        boolean hasPin = user.getPinHash() != null && !user.getPinHash().isBlank();

        if (!hasPin) {
            return new PinValidationResponse(true, false);
        }

        boolean isValid = passwordEncoder.matches(request.pin(), user.getPinHash());
        return new PinValidationResponse(isValid, true);
    }

    private UserResponse toResponse(User user) {
        boolean hasPin = user.getPinHash() != null && !user.getPinHash().isBlank();
        return new UserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getCreatedAt(),
                hasPin
        );
    }
}
