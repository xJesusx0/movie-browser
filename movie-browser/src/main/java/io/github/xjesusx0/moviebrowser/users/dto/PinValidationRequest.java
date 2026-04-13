package io.github.xjesusx0.moviebrowser.users.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

@Schema(name = "PinValidationRequest", description = "Request payload for validating a user PIN")
public record PinValidationRequest(

        @Schema(description = "ID of the user to validate PIN for", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank(message = "User ID is required")
        String userId,

        @Schema(description = "4-digit numeric PIN to validate", example = "1234", requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank(message = "PIN is required")
        @Pattern(regexp = "\\d{4}", message = "PIN must be exactly 4 digits")
        String pin
) {}
