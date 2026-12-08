import React, { useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";

function AddEditMemberModal({ open, onClose, onSubmit, member }) {
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      memberNumber: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      street: "",
      city: "",
      state: "",
      postalCode: "",
      membershipType: "Standard",
      dateOfBirth: "",
    },
  });

  useEffect(() => {
    if (member) {
      reset({
        memberNumber: member.memberNumber || "",
        firstName: member.firstName || "",
        lastName: member.lastName || "",
        email: member.email || "",
        phone: member.phone || "",
        street: member.address?.street || "",
        city: member.address?.city || "",
        state: member.address?.state || "",
        postalCode: member.address?.postalCode || "",
        membershipType: member.membershipType || "Standard",
        dateOfBirth: member.dateOfBirth || "",
      });
    } else {
      reset({
        memberNumber: "",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        street: "",
        city: "",
        state: "",
        postalCode: "",
        membershipType: "Standard",
        dateOfBirth: "",
      });
    }
  }, [member, open, reset]);

  const submitHandler = (data) => {
    const formattedData = {
      ...data,
      address: {
        street: data.street,
        city: data.city,
        state: data.state,
        postalCode: data.postalCode,
      },
    };

    delete formattedData.street;
    delete formattedData.city;
    delete formattedData.state;
    delete formattedData.postalCode;

    onSubmit(formattedData);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit(submitHandler)}>
        <DialogTitle>
          {member ? "Edit Member" : "Add New Member"}
        </DialogTitle>

        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            
            {/* ✅ New Field - Member Number */}
            <Controller
              name="memberNumber"
              control={control}
              rules={{ required: "Member Number is required" }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Member Number"
                  fullWidth
                  placeholder="M-00123"
                  disabled={!!member}   // Optional: Don't allow changing member number on edit
                />
              )}
            />

            <Controller
              name="firstName"
              control={control}
              rules={{ required: "First name is required" }}
              render={({ field }) => (
                <TextField {...field} label="First Name" fullWidth />
              )}
            />

            <Controller
              name="lastName"
              control={control}
              rules={{ required: "Last name is required" }}
              render={({ field }) => (
                <TextField {...field} label="Last Name" fullWidth />
              )}
            />

            <Controller
              name="email"
              control={control}
              rules={{ required: "Email is required" }}
              render={({ field }) => (
                <TextField {...field} label="Email" fullWidth type="email" />
              )}
            />

            <Controller
              name="phone"
              control={control}
              rules={{ required: "Phone is required" }}
              render={({ field }) => (
                <TextField {...field} label="Phone" fullWidth />
              )}
            />

            <Controller
              name="street"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Street Address" fullWidth />
              )}
            />

            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="City" fullWidth />
              )}
            />

            <Controller
              name="state"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="State" fullWidth />
              )}
            />

            <Controller
              name="postalCode"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Postal Code" fullWidth />
              )}
            />

            <Controller
              name="dateOfBirth"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Date of Birth"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                />
              )}
            />

            <FormControl fullWidth>
              <InputLabel>Membership Type</InputLabel>
              <Controller
                name="membershipType"
                control={control}
                render={({ field }) => (
                  <Select {...field} label="Membership Type">
                    <MenuItem value="Standard">Standard</MenuItem>
                    <MenuItem value="Premium">Premium</MenuItem>
                    <MenuItem value="Student">Student</MenuItem>
                    <MenuItem value="Senior">Senior</MenuItem>
                  </Select>
                )}
              />
            </FormControl>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {member ? "Update" : "Add"} Member
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default AddEditMemberModal;